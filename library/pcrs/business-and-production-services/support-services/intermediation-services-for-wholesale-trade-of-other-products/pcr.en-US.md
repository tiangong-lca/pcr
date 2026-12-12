---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-other-products
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based wholesale procurement agency for recovered paper

## 1. Scope and Applicability

Apply to the procurement agency service for one identified wholesale lot of ordinary recovered paper or paperboard sold by a third-party supplier and received and accepted as papermaking feedstock. A professional buyer appoints a legally distinct buying agent, authorizes the order and retains commercial responsibility for the purchase. The agent acts for the buyer, matches and concludes the approved order, supports receipt and accounts for supplier payment and a separately earned agency commission. Verify that the agent has no beneficial title to the paper and does not carry principal inventory risk or resell the material. Document any relationship between the entities.

Lee & Man Paper's HKEX announcement of 8 November 2018 records Lee Kwok Trading's hiring of buying agents including Winfibre (U.S.) Incorporated. The terms require written buyer approval of supplier orders and access to records for payments routed to suppliers. They separately identify commission, material price and freight-related costs. The 2 December 2021 circular reports actual purchases and delivery of recovered paper for manufacturing under the earlier agreement. It separately reports actual fees paid to Winfibre US in the historical period, including 2020. The independent financial adviser reviewed historical purchase records and matched sample purchase orders to purchase records. The agent and buyer were connected parties under the listing rules. The historical example here is the Winfibre US procurement channel under the 2018 agreement in 2020. The published records leave the particular sample's agent, supplier, title, physical receipt, acceptance and individual fee and remittance records unverified. Do not infer those facts or actual quantities from a renewal, an aggregate or a contractual fee limit.

CPC 3.0 subclass 85519 covers residual wholesale intermediation. The material is recovered waste or scrap of paper or paperboard in class 3924. The note for 61095 links the equivalent own-account wholesale material category to group 392. Use the defined 85519 route only for procurement on behalf of a buyer culminating in accepted physical wholesale supply. Exclude separately supplied commodity brokerage or transactions in financial contracts under 71522, standalone auctioning, and household or miscellaneous consumer product wholesale intermediation under 85514 or 85515. The assessed output also excludes own-account resale, direct buyer procurement without an agent, waste haulage or destruction, physical transport, recovery or sorting and pulp or paper manufacture.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-other-products |
| classification_refs | CPC 3.0 85519 residual wholesale trade intermediation narrowed to buying agency for recovered paper intended as papermaking feedstock |
| covered_products | One separately compensated wholesale procurement agency service for an authorized, received, accepted and reconciled recovered paper or paperboard lot with a separate supplier and professional buyer |
| excluded_products | Principal buy-and-sell, direct procurement, separately supplied commodity brokerage, auctioning, consumer goods intermediation, waste management, physical carriage and pulp or paper production |
| representative_product | Paid agency procurement of one ordinary recovered paper lot accepted by a papermaking buyer or its designated receiving facility with supplier payment and separately earned agency commission reconciled |
| production_route | Confirm buyer mandate and authorized lot scope → conclude the approved supplier order → check receipt and authorized acceptance → reconcile funds and agency compensation with final adjustments |
| market_state | The lot is received and accepted for industrial use, benefit and risk remain with the trading parties, and supplier payment and agency commission are reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide buying agency for one authorized and accepted wholesale lot of recovered paper or paperboard sourced from a third-party supplier for a professional buyer's papermaking supply |
| How much | 1 received and reconciled recovered-paper procurement agency lot |
| How well | Match the original authorized order, separate commercial parties, absence of agent beneficial title and inventory risk, lot identity, receipt and acceptance, supplier settlement and earned agency commission |
| How long or cycle | From attributable buyer-approved sourcing and arrangement through receipt, acceptance and financial reconciliation with applicable corrections through the declared observation cutoff |
| reference_flow_link | accepted_procurement_lot |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted and reconciled buying agency service for one recovered-paper wholesale lot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Agent and professional buyer and supplier roles with connected-party disclosures; Mandate version and original masked order and lot identifiers; Material category and intended papermaking use; Beneficial title and inventory risk evidence; Receipt and authorized acceptance and cutoff; Supplier settlement and earned agency commission with linked revisions; Agent and carrier and inspection task responsibility; Site and supplier activity coverage and causal allocation |

The native Item(s) unit has conversion factor 1. Count one original eligible procurement lot as recognized by the buyer's order and receipt records. Multiple shipments, bales, invoices or transfers for the same lot yield one item once accepted and reconciled. Use masked record links in public datasets.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_lot | accepted_procurement_lot | Number of items | Item(s) | Use cp_lot_close to reconcile original approved, accepted and fee-closed procurement lots. Use the eligible count N as the reference denominator. |
| preserve_numerators | Inventory rows | Exchange-specific property | Exchange-specific unit | Retain each verified exchange's activity unit and divide the attributable total by N. Recovered-paper mass documents lot identity or acceptance and does not normalize or allocate agency operations. Funds, commission and freight charges are reconciliation evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An authorized purchase mandate, scoped recovered-paper lot and attributable supplier sourcing activity |
| starting_condition_role | Start of buying agent foreground work, with earlier shared supplier-sourcing work by the agent included only where causally attributable to the scoped procurement |
| product_classification_scope | CPC 3.0 85519 narrowed to performed remunerated wholesale procurement agency for an accepted recovered-paper lot |
| recursive_input_rule | Use independent upstream coverage for actual agency electricity, digital support, and applicable procured acceptance support, travel and payment activity |
| upstream_dataset_requirement | Verify actual unit, supplier work, technology, region, time and double-count boundaries for each material exchange |
| disclosure | Declare commercial roles and benefit and risk, the material and actual recipient, order and acceptance scope, separate freight and physical work, corrections and resource gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_agent_work | Actual procurement and settlement | Include attributable approved sourcing and correspondence, order arrangement, delivery-status coordination and receipt and settlement reconciliation. Include documented actual procurement-related site verification by the agent when required for the eligible lot. Record agent's own tasks independently from third-party transport and handling. | lee-man-2018-agency, lee-man-2021-history, ghg-product-standard |
| split_physical_work | Freight, handling and inspection | Separate actual carrier service, warehousing, packing and loading, material sorting or recovery and papermaking. A quote, instruction or freight-inclusive charge does not prove that the agent performed physical work. Include the attributable journey or separately purchased narrow acceptance check only where the agent actually undertook or procured it within the authorized lot scope and its resources and supplier coverage are verified. Account for attributable unsuccessful visits under Section 7. Model independent material testing or wider inspection delivered as its own service separately. | lee-man-2018-agency, unsd-cpc-3, ghg-product-standard |
| require_title_and_receipt | Agency and financial roles | Verify who held beneficial title and bore inventory risk during the transaction from applicable agreements and actual order, delivery and accounting records. Match supplier settlement to the original lot and distinguish buyer funds routed through an agent from agency compensation and separately supplied transport. | lee-man-2018-agency, lee-man-2021-adviser |
| verify_boundary_and_cutoff | Activity and observation limits | Declare approval and material receipt dates and the cutoff for reconciliation and corrections. Screen office utilities, equipment and device lifetime, digital services, consumables, travel and waste for material use. Attribute actual amounts and check supplier bundling before adding separate flows. | lee-man-2021-history, ghg-product-standard |

## 6. Process Inventory Structure

Verify which of these exchanges occurred in the studied agency route. Evidence of a contracted obligation establishes the possible work scope. Use actual task and supplier records to establish the resources used. Identify other material exchanges individually and retain their evidence or their gap.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| arrange_recovered_paper | Match supplier and approved purchase order | required | Authorized buying agency and identifiable industrial paper lot | Record supplier sourcing and approved trade | Resources per accepted procurement lot |
| verify_lot_receipt | Verify the lot for buyer acceptance | required | Buyer and supplier records identify lot delivery and acceptance | Reconcile receiving evidence and actual required verification work | Resources per accepted procurement lot |
| reconcile_procurement | Close procurement and payment records | required | Buyer accepted the lot and commercial closure is documented | Reconcile supplier payment and agency fee and count reference output | 1 accepted and reconciled lot |

### Process: Match supplier and approved purchase order (`arrange_recovered_paper`)

#### Inputs

##### Product flows

###### Buying agency office electricity (`brokerage_office_power`)

Use scoped office and equipment metering for supplier sourcing, trade coordination and closeout. Keep manufacturing sites, merchants and transport operations outside this office electricity pool.

- Selected flow: Purchased grid electricity at the buying agency workspace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable buying agency office electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Purchased agency order records storage (`order_record_storage`)

Use supplier-verified occupied storage and duration attributable to order and receipt records where separately purchased. Reconcile shared archives and bundled platform services before modeling a second input.

- Selected flow: Managed storage service for buying agency order records
- Flow property / unit: Stored volume over time / GB-month
- Amount rule: Attributable occupied order storage GB-month divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

### Process: Verify the lot for buyer acceptance (`verify_lot_receipt`)

#### Inputs

##### Product flows

###### Agent procurement verification travel (`agent_site_travel`)

Include actual purchased road passenger travel for a documented agency visit and assign the lot's share. Verify the carrier activity unit and exclude all freight distance and supplier visits outside this mandate.

- Selected flow: Purchased passenger car transport for the buying agent's lot verification
- Flow property / unit: Vehicle travel activity / vehicle-km
- Amount rule: Attributable procured vehicle-km of verification trips divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_visit`
- Sources: `lee-man-2018-agency`, `ghg-product-standard`

###### Purchased acceptance evidence check (`purchased_acceptance_check`)

Use separately purchased and verified operator time for the specific lot receipt check where the agent acquired that support under the mandate. Confirm the supplier scope and remove duplicated travel or work delivered as an independent inspection product.

- Selected flow: Purchased lot-specific receipt evidence verification service
- Flow property / unit: Verifier time / h
- Amount rule: Attributable separately procured verification hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_check`
- Sources: `lee-man-2018-agency`, `ghg-product-standard`

### Process: Close procurement and payment records (`reconcile_procurement`)

#### Inputs

##### Product flows

###### Purchased supplier disbursement processing (`supplier_payment_processing`)

Use actual purchased transfer-processing events tied to supplier settlement where separately covered. Joint batches can settle several distinct lots. Verify the event and allocate its processing activity once across the lots served.

- Selected flow: Purchased supplier settlement transfer processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable settled supplier transfer events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: `lee-man-2018-agency`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted wholesale agency procurement (`accepted_procurement_lot`)

Record one original approved lot after verifying the agency mandate, buyer receipt and acceptance, and cleared supplier payment and separately earned agency commission.

- Selected flow: Accepted and reconciled buying agency service for one recovered-paper wholesale lot
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lot_close`
- Sources: `lee-man-2018-agency`, `lee-man-2021-history`, `lee-man-2021-adviser`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_agency_effort | Dedicated and shared agency work | Subdivide directly metered or recorded activities by mandate, lot, supplier and period. Use device state and logged duty for shared electricity, actual storage and occupation time for shared records, and observed work where it causes use. Reconcile dedicated, apportioned and residual quantities to the supplier or site total. | ghg-product-standard |
| split_shared_visits_and_batches | Verification trips and payments | Assign actual agency-purpose passenger trip segments and shares from documented itinerary and visit activity. Keep other clients, goods freight and third-party field operations separate. Allocate a shared supplier transfer using a verified workload driver for the service, and count each processing event once. Include attributable failed in-scope sourcing or verification work where the link is evidenced, with zero output. | lee-man-2018-agency, ghg-product-standard |
| reconcile_adjustments | Lot, rejection and replacement | Count one accepted original lot after eligible receipt and financial close. Link partial shipments to the authorized lot. Exclude cancelled, unaccepted, unresolved shortage or rejection, non-reconciled outlays and fully reversed agency fees. Keep an adjusted lot only if its changed scope and final receipt are explicitly accepted and its payable commission and supplier settlement are reconciled. Match corrections or replacements to the original lot and revise the affected cohort once where needed. | lee-man-2018-agency, lee-man-2021-adviser |
| separate_finance | Material and monetary evidence | Use commission, pass-through merchandise or freight, supplier receipts and other settlement amounts to substantiate scope and financial closure. Physical resource allocation requires observed or metered activity. Exclude material tonnage, price and fee ratios as allocation drivers for agency work. Require N greater than zero and report unresolved material pools. | lee-man-2018-agency, lee-man-2021-adviser, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lot_close | reconcile_procurement | Accepted procurement agency lot | Mandate, approved order, supplier invoice and remittance, receiving and commission records | Masked buyer, agent, supplier and original lot keys, date and approved scope, recovered-paper grade and intended use, title and risk records, shipment and receipt linkage, approval, earned agency fee, supplier settlement and adjustments | Match authorization and approved supplier order to independent physical receipt and acceptance and trace cleared cash to the supplier, commission and distinct physical freight or third-party charges. Verify the agent has no beneficial title or principal stock risk for the lot. | Item(s) | Each scoped lot and later correction | Approval through authorized receipt, settlement and declared observation cutoff | Actual agency legal entity, supply and receiving entities and sites | per reference flow | Masked original records, matched commercial and acceptance evidence and traceable final adjustment status |
| cp_power | arrange_recovered_paper | Agency office electricity | Site meter, equipment records and duty logs | Site, region, voltage, metering period, kWh, device power, recorded task and allocation pool | Allocate directly metered or physically apportioned consumption using cp_work and reconcile to the relevant meter or supplier bill. | kWh | Each metering interval | Sourcing, lot verification and attributable closeout | Actual agency office and specified service equipment | per reference flow | Meter boundary, operating activity and reconciled site total |
| cp_storage | arrange_recovered_paper | Order and receipt record storage | Supplier capacity and duration report | Site/region, service, usage scope, masked record group, occupied GB and time, GB convention, provider interval | Match actual supplier storage use with the accepted lot and attributable shared records. Preserve one compatible metering basis and verify that included digital services do not overlap. | GB-month | Each relevant supplier interval | Attributable record work, use and retention through closeout | Actual supporting storage supplier and account | per reference flow | Provider export on actual usage basis and assigned storage reconciliation |
| cp_visit | verify_lot_receipt | Purchased agency passenger travel | Transport supplier and visit records | Travel service, mode, actual segment distance, mandate and visit key, period, shared visit purposes and coverage | Match actual passenger car journeys and vehicle-km to on-site work performed under the procurement mandate. Allocate jointly used segments using recorded visit scope and journey evidence. | vehicle-km | Each eligible actual segment | Scoped agency verification and acceptance window | Actual carrier region and procurement sites | per reference flow | Journey evidence with physical distance, purpose and overlaps checked |
| cp_check | verify_lot_receipt | Purchased lot evidence verification | Supplier activity report and authorized acceptance request | Masked lot and request key, supplier, date, purchased task scope, verified hours, covered travel and relation to actual acceptance | Match actual separately supplied verification hours to the authorized lot and verified acceptance activity. Confirm which travel or other steps the purchased exchange already covers. | h | Each supplier activity interval | Actual attribution to lot delivery and acceptance | Actual agent-procured supplier and site scope | per reference flow | Supplier scope and consumption logs, verified lot link and non-overlap |
| cp_payment | reconcile_procurement | Supplier transfer processing | Actual transfer records and supplier settlement ledger | Masked transfer and lot keys, batch membership, event class, date, cleared state and scope | Join actual purchased transfer event to the supplier remittance and lot. Deduplicate and distribute the applicable activity in shared batches over the documented covered lots. | Item(s) | Each actual processing event | Lot settlement and attributable adjustments through cutoff | Actual processor and applicable supplier payees | per reference flow | Processed event definition, settled transfer and purchase scope |
| cp_work | arrange_recovered_paper | Agency activity and resource attribution | Task, visit and device records | Mandate and date, masked task or lot keys, role, planned or performed state, recorded hours or observed duty, site, shared resource or exception group | Separate actual attributable agency work and documented failed attempts from carrier, seller and production activity. Reconcile direct, shared and residual use to the relevant resource pool. | h | Each task or evidenced representative observation | Sourcing through observed closure and attributable corrections | Agent and evidenced purchased support | per reference flow | Observed time and scope, party role and reconciliation or disclosed gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_lots | accepted_procurement_lot | Count unique authorized, accepted and financially closed original recovered-paper lots, reconciling shipments according to reconcile_adjustments. Require a positive N. | cp_lot_close | Eligible count N | lee-man-2018-agency, lee-man-2021-adviser |
| calc_power | brokerage_office_power | Sum assessed electricity kWh directly traced or causally allocated to the procurement agent's scope and divide by N. | cp_power, cp_work, N | kWh per accepted procurement lot | ghg-product-standard |
| calc_storage | order_record_storage | Sum purchased attributable storage occupancy and duration in consistent GB-month and divide by N. | cp_storage, cp_work, N | GB-month per accepted procurement lot | ghg-product-standard |
| calc_visits | agent_site_travel | Sum the assigned purchased passenger vehicle-km for actual agency visits and divide by N. | cp_visit, cp_work, N | Passenger vehicle-km per accepted procurement lot | lee-man-2018-agency, ghg-product-standard |
| calc_check | purchased_acceptance_check | Sum verified, non-overlapping purchased lot acceptance verification hours and divide by N. | cp_check, cp_lot_close, N | Verification hours per accepted procurement lot | ghg-product-standard |
| calc_transfer | supplier_payment_processing | Sum deduplicated and attributable purchased supplier transfer events or apportioned events and divide by N. | cp_payment, cp_lot_close, N | Supplier transfer events per accepted procurement lot | lee-man-2018-agency, ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_roles | Buyer, supplier and agent | Verify job ownership and distinct roles and disclose connected parties. Verify actual records for agency remuneration, title and risk, receipt and acceptance, and supplier remittance. Preserve private party and financial details in protected records. | Masked match of mandate, order and settlement records with title and receiving evidence |
| quality_physical_split | Site verification and supplier coverage | Require measured or supplier-evidenced quantities and role boundaries for material activities. Match activity unit, place, period and scope, including the distinction between agent site work, supplier verification and actual goods transport. | Activity logs, trip and meter records, supplier service scope and overlap reconciliation |
| quality_closeout | Accepted cohort and adjustment history | Use consistent observations for payment, acceptance, exceptions and corrections, and retain any residual effects or data gaps. Keep the original lot key on later corrections. | Matched signed or electronic accepting records, settlement statement and dated correction log |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_procurement | Authorized and delivered physical purchase | Confirm specific mandate and approved order for a professional papermaking buyer, third-party supplier, agent's documented non-principal status and actual delivery and acceptance. Exclude speculative or standalone brokerage and direct or own-account trading. | unsd-cpc-3, lee-man-2018-agency, lee-man-2021-history |
| validate_closeout | Receipt and financial reconciliation | Require original unique lot key and matched buyer acceptance, supplier receipt of funds, earned agent fee and closure. Use the actual scope accepted after applicable adjustments, with no extra count for separate shipments or replacements. | lee-man-2018-agency, lee-man-2021-adviser |
| validate_inventory | Actual agency resources | Require N greater than zero, measured or otherwise traceable activity amounts and separate exchange numerator units. Verify physical boundaries and causal allocation. Hold quantitative use for unresolved material quantities, scopes or exchange identities. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and foreground verification, use per accepted agency procurement lot for comparable materials, order and receiving arrangements, regional and period coverage and matched party roles. |
| excluded_use | Merchandise or merchant footprint, material mass-based recycling performance, waste collection, hauling or destruction, physical freight service, speculation, or financial or industrial production estimates |
| required_metadata | Title and risk evidence, agent and supplier and buyer roles, approved lot and receipt records, settlement proof, observation periods, actual resource scope and allocation |
| required_quality_disclosure | Lot acceptance and financial completeness, related parties, outsourced and physical scope, excluded flows, supplier coverage and unresolved evidence |
| update_trigger | Change in mandate or title and risk terms, accepted material scope, supplier or sites, receipt process, commission or payment terms or material resource corrections |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 451](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451), class 3924 p. 201, 61095 p. 309, 71522 p. 389, and auctioning under 85999 p. 461 | Wholesale intermediation, traded recovered material scope, and adjacent activities |
| lee-man-2018-agency | literature | [Lee & Man Paper, HKEX announcement of 8 November 2018, Buying Agent Agreement, pp. 2–4 and Definitions p. 11](https://www1.hkexnews.hk/listedco/listconews/sehk/2018/1108/ltn20181108221.pdf#page=3) | Historical authorized buying roles, written approval, distinct commission, supplier payment records and possible verification and coordination scope |
| lee-man-2021-history | literature | [Lee & Man Paper, HKEX circular of 2 December 2021, Board letter, PDF pp. 9, 12 and 18 (printed pp. 7, 10 and 16)](https://www1.hkexnews.hk/listedco/listconews/sehk/2021/1201/2021120102326.pdf#page=18) | Prior agreement chronology, actual recovered-paper procurement and manufacturing supply versus direct procurement and later renewal |
| lee-man-2021-adviser | literature | [Lee & Man Paper, HKEX circular of 2 December 2021, Letter from Somerley, PDF pp. 28–30 (printed pp. 26–28)](https://www1.hkexnews.hk/listedco/listconews/sehk/2021/1201/2021120102326.pdf#page=28) | Historical agent remuneration, related procurement records and matched sample orders, with no individual lot closure or title inference |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable process boundary, primary activity evidence and causal allocation |
