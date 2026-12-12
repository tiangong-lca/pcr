---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-business-credit-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Initial nonbank bridge advance for a pending business combination

## 1. Scope and Applicability

This PCR covers one short-term cash bridge advance granted and funded directly by a single non-deposit-taking lender to a corporate borrower for one separately identified, pending business combination. The covered delivery is the initial advance, from deal-specific credit origination to the borrower's confirmed receipt and initial reconciliation. Establish that the credit provider acts as principal outside monetary intermediation. A bank that only transfers cash does not determine the lending route. The scope is a narrower part of CPC 3.0 subclass 71159, which includes credit outside monetary intermediation and short-term financing for corporate mergers and takeovers. [Sources `unsd-cpc3-nonbank-credit`, `faze-bridge-agreement-2022`, `rily-fy2022-form10k`]

In the historical case, the March 10, 2022 executed Bridge Loan Agreement and filed initial Term Promissory Note identify FaZe Clan Inc. as borrower and B. Riley Principal Commercial Capital, LLC as lender or initial note holder. The public note exhibit leaves the signature entries blank. The contemporaneous Form 8-K identifies an initial advance evidenced by the note. The merger registration statements connect the direct sponsor-affiliate loan to the liquidity needed while the announced combination was pending, distinguish it from the sponsor's holdings and B. Riley Securities' advisory and placement roles, and report the first amount outstanding as of March 10. The lender group's FY2022 Form 10-K describes direct lending, reports lending to FaZe on March 9 and a further advance on April 25, and distinguishes its lending from securities and fee activity. The borrower FY2022 Form 10-K uses the name B. Riley Commercial Capital, LLC and confirms actually receiving the initial March draw, the separate April draw, and full repayment at the July 19 combination close. The legal instruments and filings are retained with their respective names and dates. Confirm the legal entity, transfer and receipt value dates, and the transaction's reconciliation from the original records for any foreground dataset. [Sources `faze-bridge-agreement-2022`, `faze-first-bridge-note-2022`, `brpm-initial-bridge-form8k`, `brpm-faze-merger-april-2022`, `brpm-faze-merger-june-2022`, `rily-fy2022-form10k`, `faze-fy2022-form10k`]

Keep a second or later draw, a replacement instrument, payoff and subsequent servicing outside this first-advance service. Exclude ordinary bank business term lending (71151), unfunded commitments and guarantees, arranger-only or syndicated lending, separate debt-security issuance and trading, sponsor or PIPE equity subscription, merger advice and execution, and the borrower's operations or use of proceeds. A signed note or announced deal by itself does not evidence available funds. A combination's later outcome is reported separately from the first draw's delivery status. [Sources `unsd-cpc3-nonbank-credit`, `faze-first-bridge-note-2022`, `brpm-faze-merger-june-2022`, `faze-fy2022-form10k`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-business-credit-services |
| classification_refs | CPC 3.0 71159, narrower |
| covered_products | Initial and reconciled release of a cash bridge advance by one non-deposit-taking principal lender to one corporate borrower for a specified pending business combination |
| excluded_products | Bank business lending, undrawn and guaranteed amounts, syndicated or arranger-only services, later loan draws and payoff, separate instruments and secondary trading, sponsor and PIPE equity, merger advice, pledged assets and recipient operations |
| representative_product | Confirmed first draw received and reconciled by the original lender and borrower under a single-lender nonbank bridge facility for a pending transaction |
| production_route | Open deal-specific credit file → document credit review and approvals → execute first-draw documentation → authorize and release funds → verify borrower receipt and initial reconciliation |
| market_state | First draw actually available to the borrower with the initial release and receipt reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one initial nonbank cash bridge advance for a specified pending corporate business combination |
| How much | One received and reconciled first draw per eligible borrower, original lender, facility and pending combination key |
| How well | Record separate legal party roles, non-deposit-taking lending route, purpose, actual release, borrower receipt and reconcile both sides of the same first draw. Document any correction affecting delivery. |
| How long or cycle | From the documented start of deal-specific bridge credit origination to initial confirmation and reconciliation of borrower receipt. Declare the dates, time zone and cutoff at or after initial reconciliation. Report the bridge's term or subsequent combination outcome as context. |
| reference_flow_link | `initial_bridge_advance` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Initial nonbank bridge advance received and reconciled |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous facility and first-draw key; identified pending combination and bridge purpose; borrower and original lender roles and legal identities; evidence of route outside monetary intermediation; directly supporting parties and settlement agent; contract and first-draw approval identifiers; advance release and borrower receipt dates; initial reconciliation status and cutoff; operating locations and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_initial_advance` | initial_bridge_advance | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one first draw with verified borrower receipt and initial bilateral reconciliation using cp_advance. Several ledger postings, payment messages, revised documents or corrected transfers for one economic draw create one counted output. Count no undrawn, unreconciled, fully reversed or later draw. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified pending business combination and a recorded request or mandate initiating the specifically linked bridge facility |
| starting_condition_role | foreground_start |
| product_classification_scope | Initial credit origination, actual first cash advance and initial reconciliation for one specific pending business combination funded by an original non-deposit-taking lender |
| recursive_input_rule | Assign attributable lender work and link materially distinct delegated services once. The lender's and borrower's views of one advance and a settlement agent's transmission of it describe one output. Avoid recursive inclusion of the financing itself as an input. |
| upstream_dataset_requirement | Match actual electricity, equipment production, hosted workspace and any material supplier process or physical exchange by unit, technology, time, location and coverage. Reconcile nested inventories before combining them. |
| disclosure | Identify the roles, affiliation and source of legal capacity, credit and settlement boundaries, origination dates, release and receipt value dates, cutoff, rework, and supplier coverage and exclusions. Declare the inventory boundary as ending at initial advance delivery. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_credit_file` | bridge_origination | Include only activities attributable to this first draw or its share of common facility work. Cover deal-specific credit review, the credit agreement, first-draw authorization and documentation, and the incremental acts performed by the borrower and external providers to enable the release. Exclude general merger due diligence, negotiation, issuer administration and the pledged or financed assets themselves. | `faze-bridge-agreement-2022` `faze-first-bridge-note-2022` `brpm-faze-merger-june-2022` `ghgp-product-standard` |
| `boundary_advance` | bridge_origination | Include obtaining actual clear funds for the borrower and reconciling the original lending record with the borrower's receipt. Account for attributable correction and rework through initial reconciliation. Hold unresolved disbursements and reversed releases out of the count. Exclude later draws, refinancing, conversions, servicing, repayments, collateral operations, use of cash and closing or operating the combined entity. | `faze-bridge-agreement-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `boundary_resources` | bridge_origination | Screen actual sites, endpoint equipment, outsourced processing and storage, energy, paper, travel, wastes and direct releases across the lender and attributable participants. Add separate atomic exchanges when material and supported, consistent with the supplier system boundaries. Cash advanced, interest, fees, amounts used as security and equity subscriptions are financial records, without physical exchange quantities. | `ghgp-product-standard` `itu-ict-lca-2024` `brpm-faze-merger-june-2022` `rily-fy2022-form10k` |

## 6. Process Inventory Structure

Record attributable work by activity and actor from facility initiation through first-advance reconciliation. Match only first-advance support, including the attributable share of common facility setup. Screen independently supplied transaction handling, assessor or professional work, electricity by supply, site energy, device manufacture and end-of-life, relevant transport and further consumables, wastes and elementary releases where they occur. If material supplier activity is missing, the inventory is incomplete until the activity is evidenced or its exclusion is justified.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| bridge_origination | Originate and reconcile the initial bridge advance | required | One direct nonbank first draw reaches the borrower and initial release and receipt reconcile against the same facility and pending combination | foreground_production | per declared reference flow |

### Process: Originate and reconcile the initial bridge advance (`bridge_origination`)

#### Inputs

##### Product flows

###### Operating electricity (`bridge_office_electricity`)

Use for electricity attributable to covered staff work and self-operated systems where supply is outside a linked supplier inventory. Keep separately metered or supplied electricity separate when geography or technology differs.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable meter-based or calculated electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Laptop manufacture share (`bridge_laptop`)

Use for laptops actually used for the covered work. Use a manufacture-only inventory and count electricity supply separately unless included in a different documented supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable manufacturing share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Hosted credit-document workspace (`bridge_hosting`)

Use when an outside supplier hosts the credit-document workspace and has a documented service inventory per workspace-month. Match and separately record other measured components and vendor units when applicable. Exclude other deal rooms unless their recorded usage has a separable share for this facility.

- Selected flow: Hosted credit-document workspace service
- Flow property / unit: Workspace service time / workspace-month
- Amount rule: Attributable workspace service time from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Office copy paper (`bridge_copy_paper`)

Use when the covered work consumes the identified grade of copy paper. Separate paper of different grades when the supplies require distinct inventory records and reconcile overlapping procurement and direct consumption.

- Selected flow: Office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper mass from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Initial received and reconciled bridge advance (`initial_bridge_advance`)

Verify the facility and first draw, the lender-funded release, the borrower's receipt of available funds and initial completed reconciliation. Use contemporaneous matched records for studied advances.

- Selected flow: Initial nonbank bridge advance received and reconciled
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_advance`
- Sources: `faze-bridge-agreement-2022` `faze-first-bridge-note-2022` `faze-fy2022-form10k` `rily-fy2022-form10k`

##### Waste flows

###### Discarded office copy paper (`bridge_waste_paper`)

Use only for collected office copy paper discarded during covered activities. Match the actual destruction, sorting or treatment route. Documents retained in the initial loan file do not belong in this measured waste stream.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable collected waste paper mass from cp_waste_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste_paper`
- Sources: `ghgp-product-standard`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_parties_and_draws` | bridge_origination | Assign direct resource use by facility, draw, participant and stage. Subdivide common bridge origination work between the first draw and other served work only using records that identify work and beneficiaries. Separate credit work from sponsor, advisor, merger, transfer agent and subsequent servicing roles even where the entities are affiliated. One accepted first advance is the only counted product. | `brpm-faze-merger-june-2022` `rily-fy2022-form10k` `ghgp-product-standard` |
| `allocate_shared_resources` | bridge_origination | Use a documented driver that reflects the measured resource in the same site or system and interval. Use staff or workstation time only when occupancy or device use gives a valid basis for that resource. Use measured provider workload for shared hosting. Require reconciliation with the corresponding total and prior checks for overlap from subcontractors or nested meters. Do not use principal, fees, interest, deal size or days outstanding as physical drivers. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_advance | bridge_origination | initial_bridge_advance | Restricted executed facility and first-draw records, released transfer evidence, receipt and ledger reconciliation | unique facility and initial-draw key, identified combination, principal lender and borrower roles, corporate status evidence, signed instrument, approval and effective dates, fund release and availability dates, currency and amounts, transfer status, ledger postings, corrections and cutoff | Verify lender capacity and link signed documents and actual first-draw authorization to lender disbursement, borrower's receipt of available cash and initial reconciliation. Match gross and net timing and amounts where deductions or clearing differences occur. Use separate status dates and a common cutoff. | Item(s) | each first draw and linked correction | facility-specific start through initial reconciliation and cutoff | lender, borrower and in-scope transfer service | per declared reference flow | restricted matched release and receipt records, role and purpose records, documented reconciliation and distinct treatment of later draws |
| cp_electricity | bridge_origination | bridge_office_electricity | Site or endpoint meter, activity trace and supplier inventory | location, interval, delivered supply, direct or shared meter kWh, measured power and operating times as applicable, site and activity boundary, matched driver and total, supplier overlap | Trace kWh to actual facilities and endpoints. Where only power and operating time are measured, multiply each matching power state by recorded time and sum. Separate nested meters and use time records only for demonstrably associated shared energy. | kWh | each meter and activity interval | covered initial origination and reconciliation | sites of lender and incremental supporting work | per declared reference flow | metered or measured-state source, recorded time and reconciled coverage |
| cp_laptop | bridge_origination | bridge_laptop | Device register, stage-specific logs and manufacturing inventory | model, work location, attributable and total work time, documented lifetime-use basis, component scope and supplier overlap | Match actual devices to the manufacture-only inventory and attribute by equivalent device lifetime use. Track other devices separately. | Item(s) | each device and use interval | covered device use through initial reconciliation | participating workplaces | per declared reference flow | documented device, actual use, lifetime basis and matched manufacture inventory |
| cp_hosting | bridge_origination | bridge_hosting | Provider service inventory and workspace activity records | workspace, region, provider period and unit, measured covered and total component load, included processing, storage, energy and network coverage | Match the supplied workspace inventory and activity to the actual delivered system and interval, then allocate only the documented covered activity. Cross-check overlapping hosting, professional and network inventories. | workspace-month | each provider interval | attributable provider use through initial reconciliation | provider location and hosted environment | per declared reference flow | measurable covered workload, reconciled totals and provider scope |
| cp_paper | bridge_origination | bridge_copy_paper | Paper stock or usage, work records and supplier specification | basis weight, sheet count and area or measured mass, grade, stage, issue interval and reconciliation to other uses | Weigh paper attributable to the work in kg. Alternatively multiply evidenced count by area and basis weight and convert to kg. Attribute shared issues from reconciled usage. | kg | per issue or measured quantity | covered paper consumption through initial reconciliation | work sites using paper | per declared reference flow | mass record or verified sheet count and specification, with proof of assignment |
| cp_waste_paper | bridge_origination | bridge_waste_paper | Waste weighing or disposal manifest and activity records | waste grade, actual mass, origin, collection interval, destination, shared batch and attribution | Weigh the attributable discarded paper separately or reconcile measured shares of a shared paper waste batch. Trace actual handling coverage. | kg | each disposal batch | waste generated during covered work | collection place and treatment route | per declared reference flow | measured waste mass, provenance and treatment evidence |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `verify_received_draw` | initial_bridge_advance | Count one unique initial-draw key only after verifying original funding, borrower receipt and the reconciliation of the retained draw. Match effective, value, booking and reconciliation dates without requiring that they be identical. Treat failed or corrected transfers as separate events for effort and reconcile them to one eligible draw only when delivery is verified. | cp_advance | positive count of eligible advances in Item(s) | `faze-bridge-agreement-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `attribute_quantities` | bridge_office_electricity, bridge_laptop, bridge_hosting, bridge_copy_paper, bridge_waste_paper | For each resource and interval add the direct recorded quantity and the nonoverlapping shared resource total multiplied by the covered and reconciled driver share. Require a positive denominator for shared activity. Use the documented lifetime fraction for equipment and the supplier-specific workload for hosting. | cp_electricity, cp_laptop, cp_hosting, cp_paper, cp_waste_paper, covered driver and total driver | attributed amount per distinct exchange | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_advances` | all inventory rows | For an individual advance use the attributable quantity for the verified draw. For a declared comparable cohort sum the attributable quantities by exchange and divide by the positive count of eligible unique first draws. Include documented failed in-scope attempts or related rework once where they serve that cohort and disclose their treatment. | cp_advance, attributable quantities and comparable cohort coverage | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_parties` | initial_bridge_advance | Correlate the borrower, original non-deposit-taking lender, combination and facility from source records. Preserve both party spellings and date roles when sources differ and resolve conflicts against the original documentation before counting. Keep sensitive account or transaction details access-controlled. | cp_advance, legal documents and restricted ledger and receipt references |
| `quality_activity` | all inventory rows | Match significant activities, system boundaries, interval and region to primary records and supplier inventories. Verify denominators and deduplicate shared activity. Distinguish verified non-occurrence from missing evidence and justified exclusion. | site, device, supplier, stage and disposal records and reconciled activity shares |
| `quality_comparability` | bridge_origination | Compare only equivalent first-advance boundaries, credit-review and settlement workloads, locus of delivery, covered actors, correction treatment and supplier scope. Cohort results must disclose differences or limits in shared activity and data coverage. | activity and role records, scope, dates and declared exclusions |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | bridge_origination | Require a documented pending business combination, a corporate borrower and one original non-deposit-taking lender acting as principal for the initial advance. Reject conventional bank origination, receivables trading and separate equity, advice, guarantee or arranging work when treated as the loan output. | `unsd-cpc3-nonbank-credit` `faze-bridge-agreement-2022` `brpm-faze-merger-june-2022` |
| `validate_completion` | initial_bridge_advance | Require exactly 1 Item(s) on the accepted first-draw output and corroborated authorization, actual lender release, available cash received by the borrower and matched initial reconciliation. Reject financing evidenced only by announcement or commitment and any unresolved or voided disbursement, duplicate entry, later draw or repayment as the first-advance output. | `faze-first-bridge-note-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `validate_inventory` | all inventory rows | Require consistent physical units and documented activity across actors and supplier systems, with no repeated inclusion of meters, billed work or supplied infrastructure. Report omissions, unverified quantities and allocation limitations. Reject an incomplete material inventory as complete. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Partial life cycle inventory for first nonbank business combination bridge advance |
| downstream_use | background_dataset |
| allowed_use | Model the initial delivered bridge financing service for a comparable pending combination, with matched role, origination and clearance scope |
| excluded_use | Bank or syndicated debt, other advances and loan servicing, merger or sponsor services, securities transactions, portfolio and financed emissions, recipient operations, or financial product advice |
| required_metadata | Reference qualifiers, draw and role evidence, disclosed start, release and receipt dates and cutoff, work and supplier coverage, allocation and uncertainties |
| required_quality_disclosure | Limits in attributable activity, party and supplier boundaries, correction and cohort coverage, physical gaps, and assumptions affecting comparison |
| update_trigger | Change in original lender role, financing or transfer workflow, assistance by other parties, allocation or material energy and supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-nonbank-credit | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 383–384, subclasses 71151 and 71159. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384 | Business purpose loan services and business credit outside monetary intermediation, including short-term corporate merger financing. |
| faze-bridge-agreement-2022 | literature | Executed Bridge Loan Agreement dated March 10, 2022, Exhibit 10.1, preamble, sections 1.1–1.2, 2.1, and signature page. https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685ex10-1_briley150.htm | Exact initial principal and borrower roles, separate first advance versus conditional later draw, and original funding conditions. |
| faze-first-bridge-note-2022 | literature | Filed initial Term Promissory Note dated March 10, 2022, Exhibit 10.2, opening paragraphs and signature blocks. https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685ex10-2_briley150.htm | Dated initial instrument naming the maker and holder and referencing the executed agreement. Signature entries are blank in the public copy. |
| brpm-initial-bridge-form8k | literature | B. Riley Principal 150 Merger Corp., March 10, 2022 Form 8-K, Item 8.01, Bridge Loan Agreement. https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685-8k425_briley150.htm | Reports the agreement and that the first advance is evidenced by the note in Exhibit 10.2. |
| brpm-faze-merger-april-2022 | literature | B. Riley Principal 150 Merger Corp., Form S-4/A, Amendment No. 2, accession 0001213900-22-022103, Business Combination Proposal, Background of the Business Combination. https://www.sec.gov/Archives/edgar/data/1839360/000121390022022103/fs42022a2_brileyprinc.htm | Purpose linked to delayed combination and liquidity, first amount outstanding as of March 10, and separate April notice. |
| brpm-faze-merger-june-2022 | literature | B. Riley Principal 150 Merger Corp., Form S-4/A, Amendment No. 6, accession 0001213900-22-033697, Business Combination Proposal and Interests of BRPM's Directors and Officers in the Business Combination. https://www.sec.gov/Archives/edgar/data/1839360/000121390022033697/fs42022a6_briley150.htm | Named lending affiliate and distinct sponsor and B. Riley Securities roles, the related bridge and separate investment activities. |
| faze-fy2022-form10k | literature | FaZe Holdings FY2022 Form 10-K, Item 7, Debt, 2022 B. Riley Term Loan, and notes 1 and 8, including the term loan on p. F-22. https://www.sec.gov/Archives/edgar/data/1839360/000121390023027160/f10k2022_fazeholdingsinc.htm | Borrower's actual receipt of the initial March draw, separate April draw and repayment at July 19 closing. Preserves the filing's lender-name wording. |
| rily-fy2022-form10k | literature | B. Riley Financial FY2022 Form 10-K, Item 1, Capital Markets, and note 23, FaZe Clan, p. 154. https://www.sec.gov/Archives/edgar/data/1464790/000162828023008179/rily-20221231.htm | Consolidated direct lending context and actual March 9 and April 25 loan disclosures, July payoff, and distinct securities, underwriting and advisory activity. No bilateral transfer records. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, boundary and data collection, allocation by subdivision and physical relationships. Contains no bridge financing factor or quantity. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Boundaries and inventory for ICT equipment, operational electricity, shared infrastructure and service inputs. Contains no case-specific factor or quantity. |
