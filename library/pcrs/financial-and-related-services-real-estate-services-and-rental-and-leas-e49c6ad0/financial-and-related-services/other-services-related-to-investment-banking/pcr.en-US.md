---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-related-to-investment-banking
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Firm-commitment underwriting of a primary ordinary-share base offering

## 1. Scope and Applicability

This PCR covers one completed firm-commitment underwriting engagement for the issuer's base offering of newly issued ordinary shares in one registered public issue. The issuing company receives the underwriting service. The underwriters undertake to purchase the defined portion as principals under the agreement and perform the initial offering and closing work. A syndicate can deliver the service jointly through representatives and other members with several purchase obligations. CPC 3.0 subclass 71519 includes securities underwriting and a wider set of investment-banking services, including best-efforts offerings. The scope here is limited to the completed issuer base portion. [Source: `unsd-cpc-underwriting-2025`]

Reddit's final prospectus identified Morgan Stanley, Goldman Sachs and J.P. Morgan Securities as representatives of the several underwriters and distinguished the 15,276,527 new issuer base shares, the 6,723,473 selling-shareholder shares and the separate issuer option. The prospectus specified delivery against payment. Reddit reported completion on March 25, 2024 and full exercise of the issuer option for 3,300,000 additional shares. Its audited annual report records the new shares issued, receipt of proceeds and aggregate issuer discounts and commissions. Trading began on March 21. The Form 8-K amendment corrected the gross-proceeds figure while retaining the closing and share split. These disclosures establish an actual eligible underwriting engagement and the boundaries of its issuer base portion. The published compensation table presents terms and the annual report gives aggregate realized charges that cover the exercised option. The public records lack the base-only realized fee reconciliation, member-level base settlement records and physical inventories. Study evidence must establish the actual handoff and resource use. [Sources: `reddit-final-prospectus-2024`, `reddit-ipo-closing-2024`, `reddit-annual-report-2024`]

Exclude the selling-shareholder portion and the optional additional issuer shares from this reference flow, even when they close on the same date. Also exclude best-efforts placement, standalone advice, broker execution of secondary trades, exchange and regulatory administration, market making and stabilization, ongoing custody, and own-account venture-capital investment under CPC 71512. Include the underwriters' attributable coordination with external providers through the verified primary handoff. The issuer's use of proceeds and operations fall outside this service inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-related-to-investment-banking |
| classification_refs | CPC 3.0 71519, narrower than the full subclass |
| covered_products | Completed firm-commitment underwriting service for new issuer ordinary shares in the base portion of one registered public offering |
| excluded_products | Selling-shareholder shares, additional issuer option shares, best-efforts engagements, secondary brokerage, exchange and regulatory operation, market making, custody and own-account investment |
| representative_product | One issuer base ordinary-share underwriting engagement closed by a firm-commitment syndicate with reconciled share delivery and payment |
| production_route | Engagement preparation and diligence → coordinate primary offering and initial distribution → reconcile issuer base-share acceptance, proceeds settlement and initial handoff |
| market_state | Completed underwriting of the defined issuer base portion, with share and payment delivery evidenced |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver firm-commitment underwriting for the new issuer ordinary shares in the base portion of one declared registered public issue |
| How much | One completed issuer base engagement per issuer, public issue and declared ordinary-share class |
| How well | Executed firm purchase obligation and evidence that the issuer's new base shares were accepted against settled payment, with the agreed initial distribution handoff recorded |
| How long or cycle | From the first traceably attributable engagement preparation to confirmed share delivery, payment settlement and the initial handoff for the issuer base portion |
| reference_flow_link | `accepted_underwriting` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed firm-commitment underwriting of an issuer base ordinary-share offering |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Issuer and unique public issue key; new ordinary-share class and base portion; firm purchase obligation; syndicate roles and member coverage; distinct selling-holder and option portions; activity period and locations; closing and initial handoff evidence; purchased support and allocation coverage |

Count the full defined engagement once across all syndicate members, accounts, and payments. Share counts identify the tranche when reconciling financial records. Commissions, share counts, offering value and proceeds never represent physical exchanges or set allocation shares.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `engagement_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_acceptance. Count a delivered engagement only when the firm purchase, issuer base issuance and handoff, and cleared payment reconcile for the same declared scope. |
| `electricity_amount` | preparation_electricity, coordination_electricity, close_electricity | Energy | kWh | Record measured energy with matching site and period. Convert supplier units with a documented factor and preserve the reference denominator. |
| `operational_service_units` | underwriting_counsel, roadshow_hosting, issuance_settlement | Time or number of items | h or Item(s) | Counsel uses delivered work hours, webcast hosting uses scoped provider hours and primary settlement uses verified service events. Match each quantity to its own provider inventory basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Earliest documented underwriting work attributable to the identified issuer and issue and assignable to the issuer's base ordinary-share portion |
| starting_condition_role | foreground_start |
| product_classification_scope | Issuer base portion of one firm-commitment registered public ordinary-share offering, through reconciled primary closing and initial handoff |
| recursive_input_rule | Attribute documented subcontracted work and participating syndicate processes to the same engagement. Count each delivered activity once even where it appears in several member or provider records. |
| upstream_dataset_requirement | Match the actual supply geography and technology for energy and equipment and the delivered basis, sites and coverage for purchased services. Disclose material unmatched inputs. |
| disclosure | Issue and tranche boundary, actual sites and periods, participating and recorded syndicate members, supplier overlap, allocation records, handoff evidence, and coverage gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_primary` | Include actual attributable diligence, preparation and syndicate coordination; underwriter work supporting the primary offer and initial distribution; acceptance of the issuer base shares, payment and the associated agreed primary handoff. Include same-engagement rework. Record participation and distinguish actual closing from first trading, registration and agreement dates. | unsd-cpc-underwriting-2025, reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `boundary_tranches` | Isolate the issuer's base share issuance from the selling-shareholder and issuer option portions using the agreement and closure records. Record any simultaneous option separately. Assign only verified shared resources to the base scope and disclose resources that cannot be isolated. | reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `boundary_supply` | Include documents, counsel, roadshow support and settlement coordination actually delivered or obtained for the underwriters' base engagement. Identify providers, delegated work, and overlaps with issuer and peer work. Independently commissioned work by the issuer, exchange and agency operations are outside the boundary. |  |
| `boundary_cutoff` | The endpoint is reconciled issuance, purchase, payment and initial handoff for the base portion. Exclude independent broker executions, stabilization and market making, later transfers and long-term custody. Issuer business operations and use of issue proceeds belong to separate product systems. | unsd-cpc-underwriting-2025, reddit-ipo-closing-2024 |

## 6. Process Inventory Structure

Screen actual workspace energy, equipment manufacture and use, electronic document hosting, network traffic, in-person venue service and travel by actual mode, office heat and cooling, supplies, waste and onsite releases. Add distinct atomic rows for material activities other than the selected cards and use actual records. Identify a material use as unknown when evidence is missing. Separate that status from demonstrated absence and from scope exclusions. Public case disclosures do not supply site, supplier or physical activity quantities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Prepare the issuer base underwriting engagement | required | Actual work attributable to the declared issue and base portion | foreground_production | per reference flow |
| coordinate | Coordinate the primary offer and initial distribution | required | Actual coordination by covered principals and scoped suppliers | foreground_production | per reference flow |
| close | Accept issuer base shares and reconcile closing and handoff | required | Documentary handoff and payment evidence meets cp_acceptance | foreground_production | per reference flow |

### Process: Prepare the issuer base underwriting engagement (`prepare`)

#### Inputs

##### Product flows

###### Preparation alternating-current electricity (`preparation_electricity`)

Cover measured power attributable to diligence and documentation. Track member sites and supported power supply. Separate allocated shared workspace energy from purchased workloads that already include power.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or bill-reconciled preparation electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_prepare_power`

###### Underwriters' offering counsel (`underwriting_counsel`)

When purchased, account once for attributable time for the underwriting side's actual external legal review of the offering. Include covered closing review in this row where the same engagement delivered it. Distinguish legal work the issuer or selling holders obtained independently, and reconcile shared counsel records.

- Selected flow: Underwriting legal review service
- Flow property / unit: Time / h
- Amount rule: Attributable delivered counsel hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_counsel`

### Process: Coordinate the primary offer and initial distribution (`coordinate`)

#### Inputs

##### Product flows

###### Offer coordination alternating-current electricity (`coordination_electricity`)

Account for electricity used by covered underwriters in actual offer and distribution coordination. Reconcile common meters against preparation and closing. Keep third-party hosted power within its provider boundary.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or bill-reconciled coordination electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_coord_power`

###### Offer webcast hosting (`roadshow_hosting`)

When a purchased hosted roadshow serves the scoped engagement, account for hours of provider resources attributable to the issuer base work. Reconcile joint issuer and syndicate records and check whether the meeting, content delivery and network load are covered within the hosting inventory. Attendee time alone cannot establish hosting load.

- Selected flow: Roadshow webcast hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable provider-hosted webcast resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_webcast`

### Process: Accept issuer base shares and reconcile closing and handoff (`close`)

#### Inputs

##### Product flows

###### Closing alternating-current electricity (`close_electricity`)

Record actual underwriting work power for acceptance, settlement coordination and verification. Confirm that overlapping facility, device or supplier totals have been removed from separately counted loads.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or bill-reconciled closing electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close_power`

###### Primary issuance settlement service (`issuance_settlement`)

When an attributable processing service supports the defined closing, record its observed primary issuance settlement events and match the applicable delivery and payment route. Bound the service at the initial handoff and reconcile bundled provider activities before counting any additional separately delivered input.

- Selected flow: Primary securities issuance settlement processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable primary issuance processing events per reference flow.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_settlement`

#### Outputs

##### Product flows

###### Completed firm-commitment underwriting of an issuer base ordinary-share offering (`accepted_underwriting`)

Accept one output at the verified closing and agreed initial handoff for the issuer base shares. Require documented purchase, reconciled delivery and cleared payment for that portion. A signed contract, first trading day or later share movement cannot prove this completed output.

- Selected flow: Completed firm-commitment underwriting of an issuer base ordinary-share offering
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_acceptance`
- Sources: `reddit-final-prospectus-2024`, `reddit-ipo-closing-2024`, `reddit-annual-report-2024`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `direct_and_shared` | Assign directly attributable activities to each delivery scope first. Subdivide jointly delivered work and allocate shared loads using a demonstrated physical or operational driver such as occupied resource hours or metered server usage. The driver must represent the measured resource across the same window and denominator coverage. Keep the excluded portions in the reconciliation when they consume the shared resource. | ghg-product-standard-2011 |
| `member_and_provider_overlap` | Reconcile one activity ledger across lead, participating principal and third-party work. For shared legal review or a roadshow, match coverage and actual task or resource use before assigning a base share. A lead-only record set describes partial coverage unless the remaining member activities are documented. | ghg-product-standard-2011 |
| `financial_context` | Securities, cash and contractual fee transfers serve as transaction evidence. Use base and other share counts for closing reconciliation and identify potential common work, without allocating physical impacts by commission, cash, share count, offer price or deal value. Withhold a complete base estimate when material workload shares lack evidence. | reddit-final-prospectus-2024, reddit-annual-report-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_prepare_power` | prepare | preparation_electricity | Meter or utility record and work log | Site, meter, period, kWh, base and total resource driver | Reconcile direct or allocated electricity with recorded preparation activity | kWh | Each measured period | Attributable preparation window | Covered underwriter work sites | per reference flow | Meter or bill, measured scope and usage ledger |
| `cp_counsel` | prepare | underwriting_counsel | Legal work order and time records | Provider, task and locations, delivered hours, deal and tranche coverage | Sum attributable delivered task hours after reconciling shared engagements and duplicates | h | Each delivered task | Preparation through agreed handoff | Purchased counsel coverage | per reference flow | Redacted time records and supplier inventory scope |
| `cp_coord_power` | coordinate | coordination_electricity | Meter or utility record and work log | Site, meter, period, kWh, activity and allocation driver, shared phase use | Reconcile coordination electricity with direct activity or shared drivers and stage totals | kWh | Each measured period | Offer and primary distribution coordination | Covered coordination sites | per reference flow | Bill or metered records, supply identity and stage ledger |
| `cp_webcast` | coordinate | roadshow_hosting | Host activity record and contract scope | Provider region, process coverage, resource hours, shared scope and attribution basis | Check actual hosted resource hours and reconcile duplicate service coverage | h | Each delivered session or measured period | Attributable offering window | Actual hosting region and supported tasks | per reference flow | Supplier activity record and model boundary |
| `cp_close_power` | close | close_electricity | Meter or utility record and work log | Site, meter, period, kWh, closure activity and other included allocations | Match site records to closing and exclude other stages' portions from the same meter | kWh | Each measured period | Closing through confirmed handoff | Actual covered closing sites | per reference flow | Meter or bill plus reconciled use and supply records |
| `cp_settlement` | close | issuance_settlement | Provider processing records | Provider, issuance route, completed event key and time, delivery and payment scope, package coverage | Reconcile issued-base handoff to provider events and remove duplicate coverage across providers and parties | Item(s) | Each settled event | Original issuance closing and handoff | Primary route and identified processing provider | per reference flow | Redacted event trace and supplier inventory compatibility |
| `cp_acceptance` | close | accepted_underwriting | Underwriting agreement and reconciled close record | Issue and issuer keys, new class, base portion, principals and roles, share delivery and cleared payment evidence, initial handoff confirmation | Match executed commitment to actual issue and payment records and confirm handoff. Reconcile issuer and underwriter records for the base portion independently of other portions. | Item(s) | Once per accepted issuer base engagement | Preparation start through completed initial handoff | Issuer and participating member record scope | per reference flow | Redacted agreement, acceptance, settlement confirmation, share delivery ledger and handoff report |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_count` | accepted_underwriting | Count one closed engagement per cp_acceptance. Syndicate contributions and multiple accepted entries for the same issuer base scope add no reference outputs. | cp_acceptance | Accepted service unit in Item(s) |  |
| `base_attributable_use` | preparation_electricity, underwriting_counsel, coordination_electricity, roadshow_hosting, close_electricity, issuance_settlement | Sum disjoint direct and attributable shared amounts. For a common resource multiply measured use by base-portion driver use divided by total corresponding driver use for the same period. Divide by the verified engagement count and report the original exchange numerator unit. | cp_prepare_power, cp_counsel, cp_coord_power, cp_webcast, cp_close_power, cp_settlement, cp_acceptance | Exchange amount in its documented unit per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_tranche` | accepted_underwriting | Cross-check the issue, new share class, base issuance, eligible parties, completed purchase, payment and initial handoff. Distinguish issuer option and existing holders with actual records. | Underwriting terms and matched transaction and delivery records with scope labels |
| `quality_coverage` | all inventory rows | Reconcile member and supplier data boundaries. Identify actual activity, proxy assumptions, absent resources and unmeasured material inputs separately. Protect private buyer, account and contractual detail. | Redacted scope and allocation ledger, power and supplier coverage records, identified completeness limitations |
| `quality_sources` | all inventory rows | Verify upstream geographic, technological and temporal representativeness and inventory unit matches. Withhold any complete footprint claim where an important process or upstream link lacks support. | Dataset and unit checks, supplier coverage and documented uncertainty |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_acceptance` | Verify the issuer's base new ordinary shares were purchased under a firm commitment, delivered against cleared payment and reconciled to the agreed handoff. Verify the separate closing date and reject reliance on first trading or registration alone. | reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `validate_scope` | Match the declared issuer base portion and members' work. Exclude selling-holder and optional issuance resources outside the base share, and avoid repeated project time or provider coverage across the different parties and stages. | reddit-final-prospectus-2024, reddit-ipo-closing-2024 |
| `validate_units` | Verify one engagement in Item(s) as the unique reference flow. Match actual physical and service numerator units to their inventories and reconcile common-resource allocation against a demonstrable total. Reject financial measures as quantity proxies. | ghg-product-standard-2011 |
| `validate_coverage` | Mark missing member activity, upstream records and unavailable allocation evidence explicitly. A prospectus or annual aggregate alone supplies transaction context rather than a foreground quantity. Retain redacted audit evidence with controlled access to private details. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process or linked model of one verified firm-commitment issuer base underwriting engagement |
| downstream_use | Inventory or environmental assessment of delivered underwriting operations through primary closing and handoff |
| allowed_use | Comparable issuer base ordinary-share engagements with declared syndicate and provider coverage, equivalent closure, and compatible activity and supply geography |
| excluded_use | Securities quantities, investment advice, financed emissions, selling-holder or optional issuer portions, ongoing trading and custody, and issuer operational footprint |
| required_metadata | Reference qualifiers, closed issuer base scope and roles, attributable activity and geographic coverage, supplier-stage boundaries, allocation and closing evidence |
| required_quality_disclosure | Known member, supplier and geographic coverage, scope exclusions, estimates, missing records, and limitations on completeness and use |
| update_trigger | Changes in underwriting engagement, tranche, close or initial handoff, roster, provider overlap, consumption drivers or previously unavailable material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-underwriting-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389), p. 389, subclass 71519 | Securities underwriting and distinctions within the broader subclass |
| reddit-final-prospectus-2024 | literature | [Reddit final Form 424B4 prospectus dated 20 March 2024](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012380/reddit-final424b4.htm), cover and Underwriters pp. 223–224 | Issuer base and selling-holder scopes, representatives and several principal commitments, option and delivery against payment |
| reddit-ipo-closing-2024 | literature | [Reddit Form 8-K of 25 March 2024, Item 8.01](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012880/reddit-8xk.htm) and [Form 8-K/A explanatory note and restated Item 8.01](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012983/reddit-8xka.htm) | Historical completion, scope of actual new and existing shares and option exercise, correction of gross-proceeds reporting |
| reddit-annual-report-2024 | literature | [Reddit FY2024 Annual Report, PDF p. 77, Note 1, Initial Public Offering](https://www.sec.gov/Archives/edgar/data/1713445/000171344525000096/redditannualreport2024.pdf#page=77) and [SEC financial statement note](https://www.sec.gov/Archives/edgar/data/1713445/000171344525000018/R10.htm) | Historical trading and closing dates, issuer issuance and actual receipt net of aggregate discounts and commissions |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision and physical drivers for shared resource attribution |
