---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tobacco-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll processing of customer-owned flue-cured tobacco leaf

## 1. Scope and Applicability

Apply this PCR to retrospective environmental accounting for a separately charged industrial service at one U.S. site. The customer supplies already cured, factory-unprocessed flue-cured leaf and retains title to the incoming leaf and the packed processed leaf. The accounted service starts at documented factory receipt and ends at the first authorized factory release of one declared grade of accepted packed processed leaf. Include packing performed on the same paid order before release. Link attributable residual treatment to the order where final treatment is documented later. [unsd-cpc3-2025; universal-sec-2009; universal-sec-2016; universal-sec-2019]

CPC 3.0 subclass 88190 refers to the Division 88 note on paid manufacturing using another unit’s physical inputs and output owned outside the processor. ISIC Rev. 4 class 1200 includes industrial stemming and redrying and excludes growing and preliminary processing. This PCR selects the narrower industrial stemming-and-redrying category for already cured leaf. Verify the completed commercial activity at the order level. Exclude growing, farm first curing, merchant purchases and sales, other leaf types and factory routes, stand-alone packing or storage, post-release transport and storage, manufacture of finished tobacco products, use and end of life. Treat the factory operation as one accounting process. [unsd-cpc3-2025; unsd-isic4-1200]

Universal’s 2009 prospectus identifies fee processing of U.S. flue-cured and burley leaf and describes the stem separation, factory drying and packed output categories for its leaf business overall. Its 2016 SEC response records actual U.S. toll charges through the 2014 crop year after the customer bought unprocessed leaf directly from farmers, and distinguishes a later merchant sales arrangement. In that response “green” is the company’s term for factory-unprocessed leaf. Its 2019 annual report describes charging for processing and packing customer-owned leaf and completion before later transport to customer-designated storage. These accounts support a historical service route. Require each assessed order’s evidence for prior curing, continuous title, one applicable grade, the authorized first factory release, and environmental quantities. [universal-sec-2009; universal-sec-2016; universal-sec-2019]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tobacco-manufacturing-services |
| classification_refs | CPC 3.0 tobacco manufacturing services, narrower. See the manifest and canonical mapping for the classification relation. |
| covered_products | Paid factory conversion of already cured, factory-unprocessed customer-owned flue-cured leaf to one accepted packed processed leaf grade. |
| excluded_products | Farm and first-curing services, merchant sales, other leaf types and factory routes, stand-alone packing, storage and transport, and finished tobacco products. |
| representative_product | Fee service supplying the first accepted factory release of one grade of packed processed leaf to the customer’s account. |
| production_route | Documented receipt of cured leaf, historical industrial stemming-and-redrying activity, integrated packing, acceptance and first release within one site accounting boundary. |
| market_state | Accepted packed processed leaf under continuous customer title, measured net at first factory release before post-release storage or transport. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the contracted site service through the first authorized factory release of one accepted grade of processed flue-cured leaf. |
| How much | Service corresponding to 1 kg of accepted net processed leaf at its measured release condition, excluding all recorded packaging and handling tare. |
| How well | Confirm the completed lot against the existing order grade and acceptance specification. Record the specification revision, acceptance disposition, release authority and measured leaf condition. |
| How long or cycle | From documented site receipt through first accepted factory release of the matched order cohort, with attributable pre-release rework, holds, packing and residual management traced to that cohort. |
| reference_flow_link | leaf_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll processing service for first released flue-cured leaf |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | order and separate processing fee; continuous customer title to intake and packed output; site and period; prior curing and factory-unprocessed intake; traced lots and disjoint released sublots; accepted grade and specification revision; packing scope and actual tare; first release authority and timestamp; net released mass and measured moisture basis; stock and rework with residual fates; utility and outlet evidence coverage |

The service is the sole quantitative reference. Record the customer’s released leaf as a separate physical output using the same measurement. A later custody handover is a separate event in the ledger. Link the service burden and the physical leaf chain once in the owner’s model. [unsd-cpc3-2025; universal-sec-2019]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_release | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use 1 kg of net accepted processed leaf at its measured release condition. Determine Q from calibrated net release weights or calibrated gross weights less matched measured tare for packaging, containers and weighed supports. Use one grade and sum each uniquely released lot or nonoverlapping accepted sublot once. |
| m_leaf_balance | leaf mass and moisture | Mass | kg | Keep as-measured net mass and wet-basis moisture fraction separate for each accounted material, stock and event. When a comparable dry-matter balance is needed, use matched measured wet-basis moisture to calculate dry matter separately. Reject incompatible moisture bases and keep Q on the measured net release basis. |
| m_exchange | inventory numerators | Exchange-specific property | Exchange-specific unit | Keep each attributable numerator in its own validated unit. Electricity may be reported in kWh or converted once using 1 kWh = 3.6 MJ. Apply c_normalize to each reconciled numerator once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identifiable lots of already cured, factory-unprocessed flue-cured leaf under customer title at receipt. Include linked opening stock and its accrued burdens where required by the released cohort. |
| starting_condition_role | Factory service from intake to first authorized release for the customer’s account. Trace covered residuals to verified treatment or other disposition. |
| product_classification_scope | One fee-based factory route and an accepted packed grade within tobacco manufacturing services. The leaf movement is an independent physical flow. |
| recursive_input_rule | Trace same-order pre-release internal movements and rework through the lot ledger and cancel the corresponding internal transfers. Retain accrued burdens with held stock. Exclude previously released stock from repeat reference output. |
| upstream_dataset_requirement | Record customer leaf and packaging physically and link their upstream burdens once in the owner’s model or coordinated model. Use compatible actual supply and waste-treatment datasets once for contractor-borne exchanges. |
| disclosure | Identify the site and period, ownership and fee evidence, lot cohort, intake state, grade, authorization, measured net condition, packaging scope, stocks and rework, supply boundaries, treatment providers, direct outlets and any coverage gaps. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | service eligibility | Match the same order’s signed scope, actual separately evidenced fee, title history at receipt and release, linked lot records and authorized factory acceptance. Custody and transit risk are separate facts. Split out separately contracted services and post-release activities. | unsd-cpc3-2025; universal-sec-2016; universal-sec-2019 |
| b_gate | site and first release | Include measured burdens of attributable receipt, pre-release site work, hold, authorized rework, inspection, packing and residual handling. Bind grade and release evidence to first authorized release before later transfer or storage. Keep later loadout and receipts as custody evidence only. | unsd-isic4-1200; universal-sec-2009; universal-sec-2019 |
| b_material | owner and processor models | Track cured intake, released leaf and any other lawful physical movement separately from paid service. Reconcile customer and contractor responsibility for each packaging component, utility and treatment service. Link production, supply and disposal burdens once. | unsd-cpc3-2025; ec-pef-2021 |
| b_fates | residuals and outlets | Verify each hold, non-waste material return, waste transfer and direct outlet separately. Maintain distinct ledgers for stem, leaf rejects and captured dust where present, and document their actual dispositions. Capture pollutant quantity by identified substance or validated defined particulate fraction, compartment and covered interval. Keep collected solids and external waste-treatment flows distinct from direct emissions. Separate utility supply burdens from onsite emissions. For water, distinguish measurement at the supply or abstraction boundary, external transfer, and actual direct discharge. | ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_leaf | Factory receipt through first accepted packed-leaf release | required | Verified customer title, fee, already cured input and first factory release for a matched single-grade cohort. | One retrospective site inventory with auditable physical and environmental ledgers. | leaf_toll_service |

The cards define specific exchanges within the site boundary. Add each separately evidenced material, packaging component, supplied utility, waste transfer and outlet substance as its own exchange when present. In the absence of compatible native identification, retain the exchange in the evidence ledger and record the unresolved identity. Report an unsupported material exchange as an inventory gap.

### Process: Factory receipt through first accepted packed-leaf release (`toll_leaf`)

#### Inputs

##### Product flows

###### Received customer leaf (`cured_leaf_in`)

The native product identity covers raw leaf associated with agricultural harvest and curing. Verify flue-cured type, the factory-unprocessed state, ownership and net intake for the actual order separately. Apply the identity to the physical input.

- Selected flow: Raw tobacco `16758520-bfa4-4af9-9357-bf3f3b848a72`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_receipt`
- Sources: universal-sec-2009; universal-sec-2016

###### Purchased grid electricity (`grid_electricity`)

Use reconciled metered electricity at the actual delivery boundary with the supplier and voltage recorded in the ledger.

- Selected flow: Grid electricity delivered to the factory
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Corrugated fibreboard carton (`corrugated_carton`)

Record a carton only when this actual packaging component is used on the matched order. Keep any liner and every other component in its own ledger and exchange.

- Selected flow: Corrugated fibreboard carton for leaf packing
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: universal-sec-2019; ec-pef-2021

###### Supplied water for leaf conditioning (`leaf_conditioning_water`)

Record fresh supplied water only where a dedicated meter or reconciled site record shows that it enters the covered leaf-conditioning mist. Confirm the actual source and treatment grade for any upstream link. Internal transfers or reused water are tracked in the water balance and add no fresh supply.

- Selected flow: Supplied water for leaf conditioning
- Flow property / unit: Volume / m3
- Amount rule: Attributable supplied water (m3) divided by the positive matched net packed-leaf reference mass Q (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-tobacco-products-study-2006

#### Outputs

##### Product flows

###### Quantitative reference service (`leaf_toll_service`)

Express the retrospective fee service in kg of actual accepted net leaf at first factory release.

- Selected flow: Toll processing service for first released flue-cured leaf
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; universal-sec-2019

###### Released customer leaf (`released_processed_leaf`)

Record first released physical leaf separately for the customer’s account. Count only this physical quantity in the leaf mass balance.

- Selected flow: Accepted packed processed flue-cured leaf under customer title
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; universal-sec-2019

###### Unused intake returned to customer (`unused_leaf_return`)

Record only net unused cured leaf returned under documented non-waste disposition and matched intake lot.

- Selected flow: Returned unused cured flue-cured leaf under customer title
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: universal-sec-2016; ec-pef-2021

##### Waste flows

###### Stem waste transferred for treatment (`stem_waste`)

Include only independently measured stem material with documented waste status and receiving treatment. Track retained or legitimately transferred material in the physical ledger.

- Selected flow: Flue-cured tobacco stem waste for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-isic4-1200; ec-pef-2021

###### Discarded off-grade leaf (`rejected_leaf_waste`)

Record only discarded leaf with an evidenced receiving waste activity. Reconcile rejected lots elsewhere in the stock ledger when held, internally reworked or returned as non-waste material.

- Selected flow: Rejected processed flue-cured leaf for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Captured leaf dust transferred for treatment (`captured_leaf_dust`)

Record collected dust as its own waste mass only if transferred as waste. Match the waste receipt to the origin, period and condition of the physically contained material.

- Selected flow: Captured flue-cured leaf dust for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

##### Elementary flows

###### Direct PM10 to air (`direct_pm10_air`)

Use only independently quantified direct airborne PM10 when the site method and receiving compartment support that identity. Retain PM size coverage and method details. Avoid overlapping particulate fractions within the same characterized inventory.

- Selected flow: Particulate matter smaller than or equal to 10 micrometres emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | site exchanges | Assign dedicated attributable burdens directly. Reconcile parent and child measurements. Allocate only a measured shared remainder with a demonstrably causal physical driver covering all served activities during the same interval. Disclose the driver denominator, residual unallocated amount and material sensitivity. A material unsupported share prevents completeness. | ec-pef-2021 |
| a_rework | stock and failed work | Carry physically matched quantities and their accrued exchange totals with stock across periods. Charge pre-release attempts and rework to the same lineage. Maintain permanently failed orders in a distinct zero-output ledger. Investigate traceable shared contributions and disclose any remaining failed or unallocated burdens without dividing by zero or spreading them to unrelated grades. | ec-pef-2021 |
| a_outputs | leaf, stems and residues | The owner’s leaf output is the corresponding physical transfer with no second service contribution. Classify documented residual disposition before modelling treatment. Keep a separately marketed output, where evidenced, under explicit review for scope, materiality and multifunctionality before dataset use. Apply subdivision where possible and document supported physical allocation where needed. Do not assign substitution credits from waste diversion alone. | unsd-cpc3-2025; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these evidence ledgers at the site. Formal exchange links apply to verified native flow identity and compatible measurement only.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_receipt | toll_leaf | Customer-owned cured intake leaf | Order, fee, title and receipt ledger | Order, invoice, conversion and other fee lines, title and custody terms, source, prior curing, intake lot, timestamp, calibrated net mass or gross and matched tare, moisture basis and reading | Match signed order, actual fee and title terms to lot custody. Reconcile intake weights and recorded condition. Sum verified disjoint receipts by actual lot and lineage, keeping other charges and tare separate. Normalize the attributable receipt using c_normalize. | kg, wet-basis moisture fraction, invoice currency | Each order and receipt | Full matched lot history and title or fee amendments | Factory receiving and order records | per 1 kg reference flow | Signed order and title terms, invoice, traced intake, calibrated scales and matched condition |
| cp_release | toll_leaf | First accepted net packed-leaf release | Authorized release and weighing ledger | Order, grade, specification revision, lot or sublot, acceptance disposition, first release flag, release date and authority, calibrated gross and actual tare or net weight, release moisture, packing scope | Match acceptance and authorization to corresponding weight record and genealogy. Check prior releases and actual packaging tare on the same net mass boundary. | kg, wet-basis moisture fraction | Each first accepted release or disjoint sublot | Release window and complete associated prior records | Factory release point and authorized records | Sum one net value for each unique first release in the eligible cohort. | Dated signed release record, weight tickets and calibration, matched packaging tare and moisture evidence |
| cp_stock | toll_leaf | Leaf, packaging and carryover continuity | Physical stock and movement ledger | Original and child lots, opening and closing amounts and accrued burdens, cured receipts, approved releases, holds, internal rework, non-waste returns, rejects, stems, captured dust, samples and individual pack components | Trace movements to the same order and reconcile disjoint physical fates. Review dated stocktakes and corresponding accrued exchange totals. | kg, wet-basis moisture fraction, component count when reconciled separately | Each movement and opening and closing inventory | Complete cohort and reporting period overlaps | Intake, controlled stock, release and waste custody | Cancel internal movements once. Retain held material with its accrued burdens and reconcile each packaging component separately. | Lot genealogy, physical counts and weights, documented destination and uncertainty |
| cp_utilities | toll_leaf | Attributable supplied utilities | Meter and supply ledger | Supplier, meter hierarchy and boundary, periods, units and readings, disjoint dedicated totals, shared remainder, measured physical driver for all served activities and assigned cohort | Reconcile supplier totals and disjoint meter intervals. Assign dedicated quantities and use causal measured evidence for any shared remainder. Keep utility types and boundaries separate, including each documented carrier and source of water where present. | kWh, MJ, m3 or compatible metered unit per carrier | Each relevant meter interval | Full burden period for the matched cohort including accruals | Actual site supply and measured activity boundary | Sum disjoint measurements per carrier, then allocate each measured shared remainder once and reconcile totals. | Meter map, calibration, supply bills, driver and closure evidence |
| cp_conditioning_water | toll_leaf | Misting water, leaf moisture and verified heat carrier | Submeter, stage stock, moisture and equipment records | Order, stage and source grade; meter window, opening/closing supply or tank quantity; reused or transferred water, verified net leaf weights and matched wet-basis moisture at inlet and exit; actual thermal equipment, carrier, metering and supply coverage; observed residues, evaporation or drain/outlet | Match dedicated water readings to conditioning, separately trace internal transfers and match concurrent net leaf weights and moisture. Verify heat technology and actual supplier or meter boundaries for the same covered run. Trace any distinct outlet to actual monitoring, treatment and receiver. | m3 water, kg leaf and wet-basis mass fraction; actual heat or energy record unit | Each matched conditioning interval and the stock/mass closure | Covered conditioned, reworked and accepted lots, with attributed shared load | Conditioning to redrying and existing first release, through any implicated treatment or air/water interface | Sum disjoint fresh metered volumes or documented fresh withdrawals, retain internal circuits and stage transitions for balances, and assign shared utilities by documented physical support. | Meter and tare checks, moisture method, verified source and later water fate records |
| cp_fates | toll_leaf | Physical waste transfer and direct outlets | Waste and monitoring ledger | Origin lot or matched site interval, mass, moisture where relevant, distinct residue, status, receiving party, actual treatment, named emissions, method, outlet, receiving compartment, monitored interval, integrated load or matched concentration and flow, detection limits | Reconcile waste ticket and receiver with the physical fate. Match direct outlet monitoring to the covered site interval and compatible integration basis. | kg, compatible concentration and volume or validated mass-rate and time units | Each transfer and each independently quantified outlet interval | Matched cohort and evidenced later waste disposition | Onsite treatment and measured outlet, site handover to offsite receiver | Keep transfers separate by material and destination. Sum nonoverlapping direct loads by pollutant or defined fraction and outlet. | Dated receiver acknowledgement, verified treatment scope, monitoring logs, detection limits and coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_gate_net | leaf_toll_service, released_processed_leaf | For each eligible first release use measured net mass, or gross less all matched measured tare. Q is the sum of unique positive net masses of the accepted grade. Require finite Q greater than zero. | cp_receipt, cp_release, cp_stock | Q in kg net leaf at measured release condition | universal-sec-2019 |
| c_stock_close | leaf and individual package components | Reconcile opening stock and receipts against closing stock, accepted output, documented material returns, samples and separately quantified residues or losses using disjoint fates. Reconcile packaging separately. For a net measured mass m with matching wet-basis moisture fraction w, dry matter equals m × (1 − w). Compare only like dry bases. Keep water changes separate with measured evidence and disclose the residual difference and uncertainty without inferring a pollutant from a balance gap. | cp_receipt, cp_release, cp_stock, cp_fates | Cohort and component balances with stock accruals, disposition and uncertainty | ec-pef-2021 |
| c_utility_total | grid_electricity and other individually evidenced site utilities | For each carrier, sum nonoverlapping direct quantities plus attributable measured shared remainder and traced carry-in burdens, excluding carry-out burdens. Multiply the shared remainder by the matched causal driver share of all served activities for the same interval. Reconcile carrier and period totals. | cp_utilities, cp_stock | Reconciled attributable numerator per carrier in its own unit | ec-pef-2021 |
| c_conditioning_water | Conditioning water and distinct redrying moisture fates | Sum the attributable external fresh water actually supplied to the conditioning mist, using reconciled meter or verified withdrawals and inventory changes. Keep reused water and internal transfers within the process balance only. For a moisture balance, obtain water in each leaf quantity by multiplying the corresponding net mass by its measured wet-basis moisture fraction. Use verified density when converting the measured water volume to mass. Reconcile incoming leaf water and actual external additions with water in outgoing leaf, net stock change, measured or supported evaporation and other verified fates. Document unknown differences. Measure any actual wastewater or contact runoff separately at its receiving route and link only independently characterized outlet or transfer quantities. Keep all attributable raw totals on their own units for c_normalize. | cp_conditioning_water, cp_receipt, cp_release, cp_stock, cp_fates | Attributable external supplied volume in m3 and separately reconciled leaf-water, evaporation and transfer quantities before normalization | epa-tobacco-products-study-2006 |
| c_fate_load | waste and direct emissions | Sum net transfers separately by material and actual treatment. Use validated integrated load for a named direct emission or integrate measured rate over the corresponding interval. Where deriving a load from concentration, multiply representative concentration by compatible measured outlet volume for that interval. Use one method per outlet and interval. | cp_fates, cp_stock | Separate transfer and direct emission numerators in compatible units | ec-pef-2021 |
| c_normalize | all inventory cards | Calculate A_i / Q once, after reconciliation and site attribution. A_i is the attributable amount in the exchange’s numerator unit. Use Q for each of the distinct service and accepted physical leaf amounts. | c_gate_net, c_stock_close, c_utility_total, c_fate_load | Inventory quantities per 1 kg reference flow | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | order and gate | Verify original intake state, customer title over both material states, fee and same-order lineage through first factory authorization. | Signed contract and amendments, separate invoice entries, intake and authorization |
| dq_mass | reference service and physical balance | Require calibrated mass, contemporaneous matched tare and applicable moisture basis. Reconcile unique positive release events, stocks, separately held or failed lots and material fates. Quantify uncertainty and investigate unsupported dry-matter imbalance. | Release and inventory reconciliation, station calibration, grade disposition and matched weighing and condition evidence |
| dq_burdens | site quantities and assignments | Document complete interval and meter coverage, each shared driver and remaining unallocated load, and reconciliation across periods. Record each verified treatment endpoint, direct outlet, method, non-detect handling and excluded or missing coverage. | Meter and driver reconciliation, fate and outlet ledger, uncertainty and detection limit records |
| dq_native | inventory linkage | Verify compatible flow, property and unit role separately from supplier and treatment applicability. Preserve identity, quantity and provider gaps and evidence for an absent exchange. | Direct record and support read, site evidence, provider records and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | applicability and factory release | Exclude orders showing processor ownership, a merchandise sale, farm first curing, another leaf type or separate post-release service. Treat missing title, actual separate fee, intake, lot genealogy or first factory acceptance records as incomplete. Check for duplicate and overlapping released sublots. | unsd-cpc3-2025; unsd-isic4-1200; universal-sec-2016; universal-sec-2019 |
| v_reference | leaf_toll_service and physical leaf | Verify exactly one quantitative reference of 1 kg of service on a finite, positive, matched cohort Q. Verify calibrated net quantity, all tare, one grade and the as-released moisture report. Check that physical output, dry matter, gross packed mass, invoice mass and later handoff do not enter the denominator twice or replace Q. | universal-sec-2019; ec-pef-2021 |
| v_coverage | balances and site inventory | Verify stock and accrued burden continuity, cancelled internal movements, documented residual fates, disjoint utility assignment, actual supply and treatment boundaries and direct outlet coverage. Keep missing significant values, unresolved identities, incompatible measurements and unassigned shares visible as incomplete. Require site evidence for zero or absence. | ec-pef-2021 |
| v_conditioning_utilities | Conditioning water, redrying heat and water outlets | Verify the actually measured fresh supply, its grade, any heat utility or onsite fuel and the matched cohort allocation. Where heat is used, link separately purchased heat by its verified scope or quantify actual onsite input and the independently supported emissions from its installed source, with each covered stage counted once. A dryer alone does not establish the heat carrier. Require separate source and destination records for evidenced wastewater and any dust-contact runoff, with actual outlet constituents and volume where applicable. Keep absent and unresolved paths explicit. | epa-tobacco-products-study-2006 |
| v_linkage | model and disclosure | Check that upstream customer leaf, individual packaging, operator activity, offsite treatment and direct site emissions each have one accounting owner. Record checks performed and skipped, evidence gaps and shared allocation sensitivity. Reject unsupported proxy claims from issuer revenue, volumes or shipment summaries. | universal-sec-2009; universal-sec-2019; ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Add a verified factory service contribution to an owner’s model with one allocation of each upstream material, packaging, supply and treatment burden. |
| allowed_use | Retrospective matched orders within the declared site, U.S. flue-cured route, one accepted leaf grade, ownership, packing scope, release basis and compatible data coverage. |
| excluded_use | Whole-product footprints, other leaf grades or routes without a new applicability assessment, manufacturing or use claims, merchant product datasets, farm work and post-release activities. |
| required_metadata | Title and fee evidence, site and period, intake state, lot continuity, one accepted grade and specification revision, packing scope, first factory release, calibrated net weighing and moisture basis, stock burdens and residual fates. |
| required_quality_disclosure | Report balances and measurement uncertainty, meter and outlet coverage, shared drivers, missing values, verified identities and provider links. Public issuer sources supply no transferable site quantity ranges for grade, yield, utilities, residuals or emissions. |
| update_trigger | Change in ownership or fee arrangement, starting state, leaf grade, route or release criterion, packing, weighing or moisture basis, utility or treatment provider, direct outlet or measurement method. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 475](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Subclass 88190 and Division 88 service, input and output title, and fee boundary. |
| unsd-isic4-1200 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 1200](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1200) | Industrial leaf treatment activity and exclusion of growing and preliminary processing. |
| universal-sec-2009 | literature | [Universal Corporation, Form 424B5, 16 November 2009, prospectus pp. 5–6](https://www.sec.gov/Archives/edgar/data/102037/000119312509236858/d424b5.htm) | Historical U.S. flue-cured and burley fee service, factory packed leaf and distinct merchant business. |
| universal-sec-2016 | literature | [Universal Corporation, SEC correspondence, 29 September 2016, response to comment 3](https://www.sec.gov/Archives/edgar/data/102037/000010203716000065/filename1.htm) | Actual U.S. customer-procured leaf and invoiced toll service versus later merchant supply. |
| universal-sec-2019 | literature | [Universal Corporation, FY2019 Form 10-K, Note 2, Processing Revenue](https://www.sec.gov/Archives/edgar/data/102037/000010203719000022/uvv-20190331x10k.htm) | Paid processing and packing of customer-owned leaf, service completion and later offsite storage. |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Life-cycle inventory coverage and subdivision before evidence-based physical allocation. |
| epa-tobacco-products-study-2006 | official_guidance | [US EPA, Final Engineering Report: Tobacco Products Processing Detailed Study (2006), §3.2.4, printed pp. 3-11–3-12](https://www.epa.gov/sites/default/files/2015-09/documents/tobacco-products-processing-study_2006.pdf#page=26) | Actual misting in surveyed stemming/redrying and distinct possible dust-contact stormwater. The survey does not establish a current site-specific water source, flow or outlet. |
