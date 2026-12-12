---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.mergers-and-acquisition-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Buyer-side merger arranging and fairness opinion services

## 1. Scope and Applicability

Apply to one external adviser engaged by an identified buyer to help arrange a specific corporate merger or acquisition, with buyer acceptance of the agreed work, a delivered written fairness opinion and documented transaction closing. The adviser must substantively support arrangement of the transaction, for example by communicating deal terms on the buyer's behalf or supporting negotiation of those terms. A mandate for arranging a transaction is a narrower part of CPC 3.0 71511, “Mergers and acquisition services.” The separate CPC 3.0 71591 scope includes financial advice in relation to M&A. An opinion-only or advice-only assignment without an arranging role is outside this method. Source `unsd-cpc3-mergers-2025`.

The August 23, 2013 joint proxy statement/prospectus documents J.P. Morgan Securities LLC as adviser to Mid-America Apartment Communities, Inc. (MAA), the surviving parent in its merger with Colonial Properties Trust. On May 1 J.P. Morgan delivered a revised term sheet to Colonial on MAA's behalf and discussed its terms with Colonial's adviser. The filing records MAA's retention of J.P. Morgan under an engagement letter dated May 31 and the board's approval of that letter on June 1. At the June 1 meeting, the board discussed the financial analysis, received the adviser's oral opinion on the exchange ratio, later confirmed by delivery of the written opinion dated June 1 in Annex F, and approved the transaction. This documents actual use of the opinion and engagement formalization. The Form 8-K, signed October 2, reports parent-merger completion on October 1, 2013. The proxy's fee terms distinguish opinion delivery and closing as separate milestones and disclose a closing-contingent portion. Use those terms for milestone context. Establish payment or final engagement sign-off separately if needed. The filings establish actual arranging work, delivery and deal closing, while a foreground inventory requires the adviser's own activity and resource records. Sources `sec-maa-colonial-proxy-2013` and `sec-maa-merger-close-2013`.

Separate seller-side advice, independent escrow, custody and settlement, standalone property appraisal or business valuation, standalone legal drafting, capital raising and securities placement or underwriting, post-close integration, and real estate operation. Transaction financial analysis used to formulate the fairness opinion belongs to the arranging engagement. The proxy identifies BofA Merrill Lynch as Colonial's separate adviser. A lender, underwriter, escrow agent or legal adviser can work on the same deal or belong to the same group and still have a different service boundary. Sources `unsd-cpc3-mergers-2025` and `sec-maa-colonial-proxy-2013`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.mergers-and-acquisition-services |
| classification_refs | CPC 3.0 71511 Mergers and acquisition services (narrower) |
| covered_products | One external buyer-side engagement to arrange a specific corporate merger or acquisition, with accepted service, a written fairness opinion and verified deal closing |
| excluded_products | Advice-only or opinion-only work, seller-side advice, independent escrow/custody/settlement, separate appraisal/valuation, capital raising or securities placement/underwriting, standalone legal drafting, post-close integration and property operations |
| representative_product | One buyer's accepted external engagement to arrange a corporate merger and deliver a written fairness opinion, with verified closing |
| production_route | Mandate and arrangement → transaction analysis and written opinion → buyer acceptance and verified closing |
| market_state | Delivered advisory service with a verified deal closing and documented client acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply one buyer with one identified external adviser's substantive arranging work and agreed written fairness opinion for one corporate transaction |
| How much | One accepted engagement meeting both the opinion-delivery and transaction-closing gates |
| How well | Match the commissioned arranging role, identified transaction/version, opinion scope and actual signed deliverable, buyer acceptance record and effective closing evidence |
| How long or cycle | From documented assignment-specific work through both buyer acceptance of the agreed work and effective transaction closing. End at the later milestone. Include qualifying earlier work and documented rework on the same engagement. |
| reference_flow_link | `accepted_engagement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed buyer-side merger arranging engagement with written fairness opinion |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | engagement and transaction identifiers, buyer/adviser/counterparty and roles, commissioned arranging scope and evidence of actual arranging, start and any linked early work, delivered opinion date/version/subject/recipient, actual buyer acceptance record and date, effective transaction closing date and evidence, cutoff and eligible rework, adviser and provider sites and periods, outsourced scope and excluded mandates |

Declare the required qualifiers in the data package's metadata, process notes or reference flow comment. A board record that demonstrates receipt and use under the engagement may evidence acceptance of the opinion. Also verify acceptance of the agreed engagement scope using the client's records or an equivalent traceable demonstration. A closing announcement records the deal milestone. Use one count for the complete accepted service even where the deal has intertwined legal components or the opinion has several versions. File count, number of legal entities, deal value and adviser fees measure different things. Compare or pool only documented equivalent services with compatible delivery scope and closing and acceptance criteria.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `engagement_count` | accepted_engagement | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Verify one accepted engagement with cp_completion. Term sheets, drafts, separate company and partnership closing instruments, and fee milestones add no outputs. |
| `electricity_energy` | arrange_electricity, opinion_electricity, close_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Verify delivery point and electricity identity. Convert metered kWh to MJ using 1 kWh = 3.6 MJ. |
| `transport_distance` | adviser_air_travel | Passenger distance | person*km | Use documented traveller segments and class. Preserve mode and distance convention from the matched transport dataset. Separate actual ground journeys as applicable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Buyer authorizes the adviser to arrange a specific transaction with identifiable parties and deliverables |
| starting_condition_role | foreground_start |
| product_classification_scope | One closed, accepted buyer-side external arranging engagement with written fairness opinion |
| recursive_input_rule | Include adviser-purchased inputs attributable to the mandate. Include attributable purchased hosting or transport via a supplier inventory or evidenced resource decomposition once. Deal counterparties' operations and supplied documents are context for the service. |
| upstream_dataset_requirement | Match electricity to consumption site and supply characteristics. Link actual equipment production, transport, hosting, materials and waste treatment as applicable and disclose unverified quantities or upstream coverage. |
| disclosure | Record adviser, provider and client responsibility boundaries, accepted scope, deal milestone, early work attribution, rework, cutoffs, exclusions and physical coverage. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_arrange` | commissioned work | Include mandate setup, review of candidate structure and terms, buyer-side negotiation support, diligence review, financial analysis, opinion preparation and delivery, coordination through the later of actual acceptance and effective deal closing. Include pre-letter work only with evidence linking the authorized work to the same engagement. Include used adviser-side resources for each stage even where the document handed over is digital. | unsd-cpc3-mergers-2025, sec-maa-colonial-proxy-2013, sec-maa-merger-close-2013 |
| `boundary_roles` | related mandates | Separate the buyer adviser's delivered arranging work from seller adviser, escrow/custody and settlement, standalone valuation/appraisal and legal work, loan arrangement, securities issuance/placement/underwriting, post-close integration and operation of acquired assets. If a supplier serves both sides or includes other services, isolate only resources used for this mandate and reconcile overlapping records. The transaction parties' internal work and environmental effects of ownership transfer are outside this adviser-service output. | unsd-cpc3-mergers-2025, sec-maa-colonial-proxy-2013 |
| `boundary_rework` | abandoned steps and mandates | Attribute abandoned structures, superseded versions, repeated reviews and other rework on the same closed engagement, including unsuccessful steps that helped produce the accepted deliverable. Separate unrelated bids, lead generation, and terminated or failed deals. A terminated mandate yields zero eligible completed outputs and its direct work stays separately recorded. Any shared support attributed to eligible work requires a documented causal share. | ghg-protocol-product-2011 |
| `boundary_resources` | foreground and upstream | Screen actual offices, utilities, working devices, travel, digital hosting, network delivery, materials and wastes. Model only the attributable adviser activity and actual commissioned supplier shares with traceable evidence. Transaction consideration, securities, estimated synergies, professional fees and expense reimbursement are context. Collect the activity records underlying relevant expenses. | ghg-protocol-product-2011, sec-maa-colonial-proxy-2013 |

## 6. Process Inventory Structure

The rows describe individual exchanges to verify at the actual delivering sites and providers. Add separate cards for material facilities, telecommunications, other trip modes, other equipment, goods, waste treatment and direct releases wherever present. Record each direct release by species and receiving compartment using evidence of actual release. Purchased electricity has upstream impacts. Record applicability, amount and coverage separately. Missing data require follow-up and an uncertainty disclosure. The historical filings supply no generic quantities or ranges.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| arrange | Scope and arrange buyer transaction | required | Authorized mandate, term review, deal structuring and negotiation support attributable to the engagement | foreground preparation | per declared reference flow |
| opinion | Analyse and deliver written fairness opinion | required | Adviser analyses, review, revision and complete written opinion handoff, with actual supplier inputs where used | foreground production | per declared reference flow |
| close | Verify accepted scope and closed transaction | required | Reconcile buyer acceptance and effective closing, including any actual completion support within the cutoff, then record one eligible output | foreground delivery | per declared reference flow |

### Process: Scope and arrange buyer transaction (`arrange`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`arrange_electricity`)

Attribute electricity used for briefing, term review, meetings and arrangement at the actual consumption site. Record region, voltage and delivery point before selecting an upstream supply.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable exchange amount per declared reference flow from `cp_arrange_energy`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_arrange_energy`
- Sources: ghg-protocol-product-2011

###### Economy-class air passenger transport (`adviser_air_travel`)

Apply only to documented flown economy-class segments attributable to the adviser mandate. Other classes and ground transport require separate specific exchanges for actual journeys.

- Selected flow: Economy-class air passenger transport
- Flow property / unit: Passenger distance / person*km
- Amount rule: Attributable exchange amount per declared reference flow from `cp_air`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources:

### Process: Analyse and deliver written fairness opinion (`opinion`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`opinion_electricity`)

Attribute electricity for in-house financial analysis, document preparation and review. Reconcile shared office electricity and separate supplier electricity already included in hosted services.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable exchange amount per declared reference flow from `cp_opinion_energy`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_opinion_energy`
- Sources: ghg-protocol-product-2011

###### Adviser laptop computer (`laptop_share`)

Conditional on actual laptop use. Record the attributable manufacturing share of each configured laptop across all covered stages in this row. Direct operating electricity is assessed separately unless included in the supplier inventory.

- Selected flow: Adviser laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable exchange amount per declared reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: ghg-protocol-product-2011

###### Managed deal-room data storage service (`hosted_storage`)

Conditional on purchased storage used for analysis or controlled delivery. Collect attributable capacity-time and reconcile region, redundancy and covered infrastructure with the supplier. Other material service functions require a separate scope and activity record.

- Selected flow: Managed deal-room data storage service
- Flow property / unit: Storage capacity-time / GB*h
- Amount rule: Attributable exchange amount per declared reference flow from `cp_hosting`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: ghg-protocol-product-2011

### Process: Verify accepted scope and closed transaction (`close`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`close_electricity`)

Record actual adviser-side activity for in-scope closing and acceptance coordination or verification. Reconcile handoff with the opinion stage. A closing date alone establishes no electricity demand.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable exchange amount per declared reference flow from `cp_close_energy`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_close_energy`
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Completed buyer-side merger arranging engagement with written fairness opinion (`accepted_engagement`)

Count the agreed and accepted engagement after the written opinion is delivered and the transaction closes. The buyer receives one service output with its linked deliverables and milestones.

- Selected flow: Completed buyer-side merger arranging engagement with written fairness opinion
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: sec-maa-colonial-proxy-2013, sec-maa-merger-close-2013
- Range: Exact normalized output (calculate_count)
  - Range role: `allowed_range`
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per declared reference flow
  - Basis kind: `reference_flow`
  - Evidence kind: `method_formula`
  - Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_resources` | shared facility, equipment and service exchanges | Subdivide by task or meter first. Reconcile shared electricity with meter intervals and evidenced device draw and use or suitable occupancy basis for shared facilities. Allocate hosted capacity using the provider's evidenced activity basis. For laptop manufacture use recorded project utilization against supported total lifetime use or allocate only the already attributed period share, with a persistent asset ledger. Reconcile all shares to their source totals and keep cumulative asset shares at or below one. Document rationale, material gaps and sensitivity. | ghg-protocol-product-2011 |
| `allocate_mandates` | one or multiple engagements | The opinion and closing support are parts of one eligible output. Allocate shared physical activity across distinct mandates by an evidenced causal driver such as device activity or verified staff time for comparable tasks. Include rework directly attributable to this engagement. If a material common burden cannot be apportioned on a supported basis, disclose and review it before claiming complete coverage. Share consideration, transaction price, fee structure, internal hours alone and alleged avoided impacts do not represent physical exchanges. | ghg-protocol-product-2011, sec-maa-colonial-proxy-2013 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | close | accepted_engagement | Engagement milestone record | mandate and deal ID, buyer/adviser roles, evidence of arranging activity, assigned deliverables, version and delivery date, acceptance evidence and date, closing evidence and date, cutoff | Match the mandate, actual work, issued opinion, client acceptance and effective closing. Reconcile component closings and repeated deliverables to one record. | Item(s) | each mandate at both gates | authorized start through later of acceptance and closing | adviser and buyer evidence | per declared reference flow | engagement letter/work order, term-sheet or negotiation records, signed opinion, acceptance and closing evidence |
| cp_arrange_energy | arrange | arrange_electricity | Meter and task ledger | meter/site, region, voltage, period, measured kWh, measured device draw, use or occupancy, stage tags, supplier overlaps | Match intervals to task logs or apportion common totals using a supported causal driver. Reconcile all allocations to the metered period and remove duplicate provider shares. | MJ | each measured interval | term review and negotiation support, including attributable rework through cutoff | actual adviser offices and facilities | per declared reference flow | readings, facility/occupancy records, calculation and scope reconciliation |
| cp_opinion_energy | opinion | opinion_electricity | Meter and task ledger | meter/site, region, voltage, period, measured kWh, measured device draw, use or occupancy, stage tags, supplier overlaps | Match intervals to task logs or apportion common totals using a supported causal driver. Reconcile all allocations to the metered period and remove duplicate provider shares. | MJ | each measured interval | financial analysis, review and delivery, including attributable rework through cutoff | actual adviser offices and facilities | per declared reference flow | readings, facility/occupancy records, calculation and scope reconciliation |
| cp_close_energy | close | close_electricity | Meter and task ledger | meter/site, region, voltage, period, measured kWh, measured device draw, use or occupancy, stage tags, supplier overlaps | Match intervals to task logs or apportion common totals using a supported causal driver. Reconcile all allocations to the metered period and remove duplicate provider shares. | MJ | each measured interval | actual engagement acceptance and closing support, including attributable rework through cutoff | actual adviser offices and facilities | per declared reference flow | readings, facility/occupancy records, calculation and scope reconciliation |
| cp_asset | opinion | laptop_share | Asset-use and manufacturing ledger | asset ID and configuration, adviser time by task, cumulative lifetime/service denominator or attributable period share, prior shares, upstream manufacturing record | Reconcile attributable use against supported asset denominator; include other stage use once in the ledger. Disclose uncertainty and revise estimates with actual information. | Item(s) | each asset and project cutoff | attributable usage over all included stages | adviser-controlled assets | per declared reference flow | asset and use logs, manufacturing inventory, share reconciliation |
| cp_air | arrange | adviser_air_travel | Journey and traveller ledger | route, flown segments, itinerary class, actual travellers, distance convention, purpose, shared-trip fraction | Match flown journeys to mandate and allocate multi-purpose segments by documented causal share. Record separately any changes and unused tickets with no travelled distance. | person*km | each journey | qualifying journeys through cutoff | actual adviser itineraries | per declared reference flow | itinerary plus evidence of flown segment, task record, matching mode and class |
| cp_hosting | opinion | hosted_storage | Supplier storage activity | provider, location, provisioned capacity, storage use/time, redundancy, delivery cutoff, power/equipment/network coverage | Reconcile actual attributable supplier storage activity to supplier inventory units. Include other in-scope hosted activity once with separate evidence and exchanges where distinct. | GB*h | each provider period | attributable usage through cutoff | supplying data centres | per declared reference flow | provider activity export, versioned inventory and boundary reconciliation |
| cp_other | close | actual additional exchanges | Material exchange and site screen | resource or release identity, supplier, site, measured amount and unit, date, stage, driver, waste treatment or receiving compartment, missing evidence | Review purchase, meter, device, travel, network and waste records. Retain a separate collection record for every material exchange and reconcile supplier overlap. | actual specific exchange unit | each transaction or measurement interval | attributable full engagement through cutoff | included adviser and supplier sites | per declared reference flow | primary record, reconciliation and data-gap log |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_count` | accepted_engagement and inventory | Reference output is 1 Item(s). Assign actual attributable totals to one engagement. For a homogeneous set with matching scope and gates, divide each attributable total by the number of verified eligible engagements. An ineligible mandate contributes no reference output. | cp_completion, attributable totals | exchange amount per declared reference flow | sec-maa-colonial-proxy-2013, sec-maa-merger-close-2013 |
| `calculate_energy` | electricity rows | MJ = attributable measured kWh × 3.6. Preserve the declared output basis. | cp_arrange_energy, cp_opinion_energy, cp_close_energy | MJ per declared reference flow | |
| `calculate_asset` | laptop_share | Multiply the matching production inventory by attributable use over total supported asset use. If only a period is observed, subdivide the documented manufacturing share already assigned to that period. Record the period and cumulative fractions. | cp_asset | Item(s) share per declared reference flow | ghg-protocol-product-2011 |
| `calculate_transport` | adviser_air_travel | Sum actual segment distance × adviser passengers × attributable trip fraction for each matching air service profile. Retain class and distance convention. | cp_air | person*km per declared reference flow | |
| `calculate_hosting` | hosted_storage | Sum actual attributable storage capacity × time using the supplier's documented basis, then match the inventory unit and scope. Capacity-time alone gives no energy estimate. | cp_hosting | GB*h per declared reference flow | ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_milestones` | accepted_engagement | Reconcile actual arranging, signed opinion handoff, buyer acceptance and effective closing for the same mandate. Distinguish records of opinion delivery, payment terms, and final sign-off. | cp_completion, sec-maa-colonial-proxy-2013, sec-maa-merger-close-2013 |
| `quality_activity` | foreground exchanges | Retain completeness and uncertainty review, task/period attribution, supplier boundaries, anchored identifiers and actual measured/recorded amounts. Generic offers, fees, closing date and published valuations supply no physical quantities. | cp_arrange_energy, cp_opinion_energy, cp_close_energy, cp_asset, cp_air, cp_hosting, cp_other |
| `quality_representativeness` | datasets and substitutes | Match facility and supplier geography, dates, technology and scope. Document unresolved identities, missing data, reviewable substitutions and sensitivity. A material gap blocks a complete cradle-to-gate claim. | ghg-protocol-product-2011 |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible` | accepted_engagement | Require arranging evidence and one accepted buyer-side engagement whose actual written opinion and deal closing are verified. Reject changes of denominator to fees, currencies, documents, legal vehicles, proposed deals or opinion-only work. | unsd-cpc3-mergers-2025, sec-maa-colonial-proxy-2013, sec-maa-merger-close-2013 |
| `validate_boundary` | all processes | Reconcile responsibility, cutoff and related mandates, shared supplier activities, abandoned steps and later operations. Prevent overlap with seller adviser, independent escrow, legal, appraisal, financing, underwriting and property operations. | unsd-cpc3-mergers-2025, sec-maa-colonial-proxy-2013 |
| `validate_inventory` | all exchanges | Check site- and scope-matched exchange identity, evidence, unit, normalized amount and nonoverlapping resource coverage. Review unknown and materially missing activity explicitly. Reject fee-derived quantities, unsupported defaults, and cumulative allocation above the source total. | ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | buyer_merger_arranging_service_production |
| downstream_use | component unit process for the declared buyer-side external adviser |
| allowed_use | Product LCA of the identified arranging engagement or an equivalent scoped service with evidenced representativeness |
| excluded_use | Financial, legal or voting advice, whole-deal footprint, acquired-asset operations or financed emissions, and comparisons based only on deal count, fee or value |
| required_metadata | Reference qualifiers, written-opinion and closing evidence, bounded client acceptance, activities and sites, attribution and provider coverage |
| required_quality_disclosure | Physical data and identity gaps, comparability limits, known and assumed supplier coverage, rework and allocation sensitivity |
| update_trigger | New mandate, deliverable or buyer, material scope or supplier change, revised acceptance or closing evidence, corrected measured activity or allocations |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mergers-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, June 30, 2025, printed pp. 388–389 and 391, subclasses 71511, 71512 and 71591. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Arranging boundary versus related consultancy and arranging corporate financing. |
| sec-maa-colonial-proxy-2013 | official_guidance | MAA and Colonial Properties Trust definitive joint proxy statement/prospectus dated August 23, 2013, Form 424(b)(3). Background of the Mergers pp. 82–83, 87–88; Opinion of MAA's Financial Advisor pp. 98–104; Opinion of Colonial's Financial Advisor p. 104; Annex F pp. F-1–F-2. https://www.sec.gov/Archives/edgar/data/912595/000119312513345326/d570290d424b3.htm | Registrants' historical evidence of actual arranging work and retention, board receipt and use, opinion scope and fee milestones. Use compensation terms for milestone context and verify inventory and final settlement separately. |
| sec-maa-merger-close-2013 | official_guidance | MAA and Mid-America Apartments, L.P., Form 8-K, report date October 1, 2013, signed October 2, Item 2.01. https://www.sec.gov/Archives/edgar/data/1581776/000119312513388921/d604528d8k.htm | Registrants' evidence of effective completion of the parent merger on October 1, with linked partnership merger. |
| ghg-protocol-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapters 6–9, unit of analysis, boundary, data collection and allocation. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Supports direct physical attribution and subdivision before allocation and reporting of data quality. Provides no default service quantities. |
