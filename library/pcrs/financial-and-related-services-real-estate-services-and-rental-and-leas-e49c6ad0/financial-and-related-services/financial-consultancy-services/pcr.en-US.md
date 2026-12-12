---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-consultancy-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned written M&A financial fairness opinions

## 1. Scope and Applicability

Use this PCR for one issue-specific written financial fairness opinion commissioned from a separate financial adviser by a corporation for its designated decision body, such as a board or special committee. The mandate identifies the proposed merger or acquisition, the consideration question and addressed constituency, the decision body and the required written output. Count a versioned opinion after documented delivery to and acceptance by that body for its stated purpose. A separately contracted adviser can have other roles or disclosed interests. Record relevant relationships and distinguish the resources used for this opinion from those used in the other roles. The assessed product is the advisory service through delivery.

The City Office REIT definitive merger proxy identifies Raymond James & Associates, Inc. as an engaged financial adviser. The adviser presented its oral opinion to the board on 23 July 2025 and confirmed it in a written opinion bearing that date and addressed to the board. Annex C contains that written opinion and records adviser committee approval for delivery. The proxy states that the board used the opinion in its deliberations and that the company paid a separately itemized fixed fee upon delivery. The written document and oral presentation represent one assignment. JLL Securities' distinct opinion is in Annex B. Disclosed lending, other advisory and financing roles, financial interests and separate fees contingent on asset-sale or merger closings establish distinct relationships and activities. The issuer reported actual merger completion and credit-agreement discharge on 9 January 2026. The opinion was delivered months earlier. The public records establish a completed, separately identifiable advisory output and leave its internal resource use and supplier boundaries unverified.

CPC 3.0 subclass 71591 includes financial advisory services in relation to mergers and acquisitions. This PCR covers the narrower written opinion route. Exclude transaction arranging, negotiation and execution (71511), corporate finance and capital arranging (71512), financial management consulting about valuation or payment methods (83112), separately commissioned asset appraisal, underwriting, tax or legal advice, ongoing investment advice, general market intelligence, board decision making and implementation and the operations of the entities or assets involved. Internal analysis for the scoped opinion falls within the advisory service. The life-cycle record identifies the cited sources and their coverage without reproducing the financial models, findings, transaction terms or values.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-consultancy-services |
| classification_refs | CPC 3.0 71591 Financial consultancy services, narrower scope |
| covered_products | Commissioned issue-specific written M&A financial fairness opinion, versioned, delivered to and accepted by the designated corporate decision body |
| excluded_products | Transaction arranging, execution and financing, management advice, standalone appraisal, tax and legal services, investment decisions and underlying asset operations |
| representative_product | One accepted final written opinion for one declared advisory mandate, proposed transaction scope and designated decision body |
| production_route | Establish mandate and prepare authorized inputs → conduct and review scope-specific analysis → approve, present and deliver the written opinion |
| market_state | Delivered financial advisory service at documented acceptance of the defined written opinion |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare and deliver one issue-specific written M&A financial fairness opinion to the designated corporate decision body |
| How much | 1 accepted written opinion for one independently identified mandate |
| How well | Match the question, addressed constituency, as-of date, scope, limitations, role disclosures, review and approval record, and accepted written version to the mandate |
| How long or cycle | From commencement of work on the scoped opinion through acceptance of its written delivery. Declare the actual production period, as-of date, version and acceptance date separately. |
| reference_flow_link | accepted_fairness_opinion |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned written M&A financial fairness opinion |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commissioning entity and designated decision body; adviser and relevant other roles or interests; mandate and opinion scope; addressed constituency and question; as-of date and reviewed version; authorized information coverage and limitations; approval record and accepted written version; actual work sites and period; acceptance evidence; physical inventory coverage and supplier boundaries |

The native reference unit Item(s) has factor 1. Count each independently scoped and accepted written mandate once. An oral presentation, repeated deliberation, corrections or copies for the same scope are part of one output. A separate opinion requires its own identifiable mandate, adviser role, delivery and acceptance evidence. Merger completion and contingent payment events do not change the output count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_opinion_count` | accepted_fairness_opinion | Number of items | Item(s) | Count a matching written opinion and accepted scope once using cp_acceptance. Replace superseded versions for the same scope and distinguish a separately commissioned opinion. |
| `measure_electricity` | intake_electricity, analysis_electricity, delivery_electricity | Energy | kWh | Use measured or physically attributed delivered electricity by site and period. Convert 1 kWh to 3.6 MJ if the linked dataset requires it. Reconcile facility, device and supplier coverage. |
| `measure_data_room` | opinion_data_room | Workspace use over time | workspace·day | Sum documented attributable active workspace-days on the matching supplier unit. Reconcile concurrent permissions and duplicate logs for the same workspace and day. User count and subscription price cannot measure this exchange. |
| `measure_storage` | opinion_object_storage | Occupied data volume over time | GB·h | Sum recorded occupied decimal GB multiplied by actual hours. Use replication consistent with supplier coverage. Capacity, transfers and invoice totals are not occupied volume-time. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A corporate decision body commissions a bounded written financial fairness opinion and the adviser can obtain authorized information for that opinion. |
| starting_condition_role | Identify the mandate, distinct adviser and recipient, and authorized information boundary. Treat already existing transaction and company records as evidence inputs and include their opinion-specific preparation and use. |
| product_classification_scope | Issue-specific commissioned M&A financial fairness opinion through delivery and documented acceptance by the designated corporate decision body |
| recursive_input_rule | Use one opinion identifier across suppliers and internal teams. Link each purchased opinion-specific component once. Reconcile supplier inventories against the adviser activity and exchanges already included in the component. |
| upstream_dataset_requirement | Match actual equipment configuration, service scope, period, geography and measurement unit before linking a dataset. Identify shared infrastructure, facilities, power, network, replication and support already represented. |
| disclosure | State actual mandate, period and sites, recipient, adviser and supplier roles, known overlaps, delivery version and evidence gaps. Identify post-acceptance retention obligations separately. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_intake` | mandate_intake | Include opinion-specific engagement setup, disclosure and conflict documentation, authorized data intake, necessary clarification and work planning. Exclude prior production of ordinary financial records and transaction materials. Include only incremental opinion-specific access, retrieval or preparation from common data services. | `unsd-cpc3-71591`, `city-office-proxy-2025`, `ec-pef-2021` |
| `sb_analysis` | opinion_analysis | Include adviser-side review of inputs, work on the bounded question, documented internal quality checks and attributable corrections. Separate negotiations, entity-level management assistance, financing and distinct opinions. Use task records and matched supplier scope for shared inputs. | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `ec-pef-2021` |
| `sb_delivery` | opinion_delivery | Include preparation and approval of the written opinion, attributable presentation, controlled transfer and correction through recipient acceptance of the final version. Exclude the corporate body's own deliberation and decision, public proxy preparation or distribution, signing and closing of the deal, and later operations. | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `city-office-close-2026` |
| `sb_financial_context` | all phases | Keep the delivery fee, any separately contingent compensation, investment positions, lending, merger consideration and financing settlements outside physical exchange sums. Fee descriptions and direct resource records can establish scope and completion evidence. Require physical activity data for inventory and allocation. | `city-office-proxy-2025`, `city-office-close-2026`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mandate_intake | Opinion mandate and information intake | required | From commencement of work within the opinion mandate | Establish role and scope, authorized input coverage and work records | Dated opinion mandate and intake record |
| opinion_analysis | Opinion-specific analysis and review | required | Until the opinion analysis and checks are complete, including attributable rework | Prepare and review the analysis and record scope limitations | Linked analysis and review activity records |
| opinion_delivery | Written approval, delivery and acceptance | required | Through documented acceptance of the written opinion | Approve and deliver the scoped opinion and record acceptance | accepted_fairness_opinion |

Record additional material exchanges when present, including attributable facility use, distinct supplier market-data or analytical services, actual network transfer, hosted compute, travel legs by actual mode, printing services, packaging and treatment. Give each actual atomic exchange a matching scope, collection method and source. Record separately how joint subscriptions, shared travel and facility use are attributed, and verify the physical coverage within any linked hosted service. Demonstrate an exchange's absence before excluding it as inapplicable. Missing or unmatched measurements remain inventory gaps.

### Process: Opinion mandate and information intake (`mandate_intake`)

#### Inputs

##### Product flows

###### Opinion intake electricity (`intake_electricity`)

Include confirmed low-voltage electricity used by the provider for mandate definition, access preparation and information intake.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed opinion-intake electricity by supplied site and work period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake_power`
- Sources: `ec-pef-2021`

###### Opinion data room access (`opinion_data_room`)

Include separately attributable use of a hosted data workspace for the opinion when documented and outside any linked supplier exchange.

- Selected flow: Hosted virtual data room access service
- Flow property / unit: Workspace use over time / workspace·day
- Amount rule: Sum eligible active workspace-days with evidence for attribution to the opinion and compatible supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_data_room`
- Sources: `ec-pef-2021`

### Process: Opinion-specific analysis and review (`opinion_analysis`)

#### Inputs

##### Product flows

###### Opinion analysis electricity (`analysis_electricity`)

Include confirmed low-voltage electricity for covered information review, analysis and attributable quality checks at provider sites.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured or physically attributed quantities and reconcile separate device estimates, office circuits and supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_power`
- Sources: `ec-pef-2021`

###### Attributed opinion workstation (`advisory_workstation`)

Include the applicable production share of an adviser-operated desktop workstation used for the opinion when the production burden is outside linked device or facility supply.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply the actual workstation count by documented opinion-specific active hours divided by evidenced positive lifetime active hours. Keep operating electricity separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_advisory_workstation`
- Sources: `ec-pef-2021`

###### Separately supplied opinion object storage (`opinion_object_storage`)

Include matched hosted object storage for temporary working files where it was supplied outside the data room or other linked digital service.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum privacy-safe occupancy telemetry by provider region and time. Count each included copy and interval once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_opinion_storage`
- Sources: `ec-pef-2021`

### Process: Written approval, delivery and acceptance (`opinion_delivery`)

#### Inputs

##### Product flows

###### Opinion delivery electricity (`delivery_electricity`)

Include confirmed low-voltage electricity used by the adviser for final review, presentation and transmission or revisions through acceptance.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed delivery-phase electricity and exclude previously attributed or supplier-covered quantities.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery_power`
- Sources: `ec-pef-2021`

###### Opinion delivery paper (`opinion_paper`)

Include uncoated office paper if physically used in provider-side review or delivery and outside linked printing services.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum net mass of in-scope use, measured or calculated from actual count, sheet area and evidenced grammage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_opinion_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted written financial fairness opinion (`accepted_fairness_opinion`)

Count the matched written opinion once, using documented acceptance for its defined scope and version.

- Selected flow: Accepted commissioned written M&A financial fairness opinion
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `city-office-proxy-2025`, `city-office-raymond-annex-2025`

##### Waste flows

###### Discarded opinion paper (`opinion_paper_waste`)

Include this separated waste stream when the provider actually discards in-scope uncoated office paper through a recorded route.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Use weighed mass or a traceably attributed share for the actual receiving treatment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_mandate` | Dedicated work | Attribute the work specific to the written opinion, including attributable rework and the oral presentation, directly to the same mandate. Subdivide different written opinions, arranging, appraisal and financing by documented activity first. | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `ec-pef-2021` |
| `alloc_shared` | Shared computing, workspace, facilities and travel | Use an evidenced physical driver matched to the measured resource. Examples include metered device energy, active device hours for an asset share, occupied area-time for a serviced room, or shared trip portions supported by travel records. Reconcile all shares to the source quantity. Fees, asset values, hours of professional effort without a physical relationship and contingent compensation do not provide physical allocation drivers. | `city-office-proxy-2025`, `ec-pef-2021` |
| `alloc_supplier_overlap` | Joint digital use and shared site services | Assign resources supplied within the verified service boundary once. Reconcile overlap between data-room, hosting and direct site measurements, and retain a gap when separate coverage cannot be established. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_power | mandate_intake | intake_electricity | Meter and activity ledger | Site, supply interface, period, meter scope, kWh, study share | Match metered or physically estimated quantities to eligible mandate and intake activity without duplicating other phases. | kWh | Each applicable interval | Actual setup and intake period | Actual adviser intake sites | per reference flow | Meter or device record and dated activity evidence |
| cp_data_room | mandate_intake | opinion_data_room | Hosted workspace usage record | Opinion key, workspace key, approved use period, eligible active days, supplier service unit, region and included services | Check usage and matched service coverage. Allocate shared days to opinion-specific use on a defensible physical basis and reconcile duplicates. | workspace·day | Each eligible workspace-day | Actual use within opinion production | Actual supplier region and receiving workspace | per reference flow | Provider scope and dated access coverage without client content |
| cp_analysis_power | opinion_analysis | analysis_electricity | Meter and device activity ledger | Site, stage interval, supply and meter boundary, kWh, shared coverage | Match readings or measured power and time to opinion activity. Reconcile relevant boundaries and shared use. | kWh | Each metered or activity interval | Actual analysis and review period | Actual adviser and specialist work sites | per reference flow | Meter and device activity evidence and coverage reconciliation |
| cp_advisory_workstation | opinion_analysis | advisory_workstation | Asset and usage register | Asset identifier, configuration, eligible active hours, lifetime active hours, included equipment scope | Verify actual device and record use and lifetime hours on the same basis before allocating production. | Item(s) | Each relevant device | Actual eligible work intervals | Actual equipment sites | per reference flow | Asset register, verified duration or lifetime basis and supply coverage |
| cp_opinion_storage | opinion_analysis | opinion_object_storage | Provider storage register | Opinion key, region, tier, occupied GB, elapsed hours, replication and supplier unit | Export usage metadata, match physical scope and exclude copies already included in the data room or other service. | GB·h | Each occupied-volume interval | Actual eligible occupancy through acceptance | Actual hosted service region | per reference flow | Provider occupancy and coverage record |
| cp_delivery_power | opinion_delivery | delivery_electricity | Meter and delivery activity ledger | Site, interval, supply and meter boundary, kWh, eligible usage and vendor coverage | Match final preparation, presentation and transfer activity to covered electricity and exclude quantities already counted. | kWh | Each covered interval | Final approval through accepted written delivery | Actual adviser and delivery sites | per reference flow | Meter and handoff record and overlap check |
| cp_opinion_paper | opinion_delivery | opinion_paper | Print and material-use ledger | Grade, mass or sheet count, sheet area, grammage, print task and supplier scope | Weigh in-scope use or derive net mass from actual sheets and grade. Reconcile stock and waste and any separately supplied printing. | kg | Each covered print task | Provider review and delivery through acceptance | Actual print site | per reference flow | Paper specification and measured use or print log |
| cp_paper_waste | opinion_delivery | opinion_paper_waste | Waste disposition record | Paper grade, mass, share, date, receiving operator and treatment boundary | Verify transferred mass and evidence for any share. Reconcile secure disposal service coverage with the same waste stream. | kg | Each actual disposition | Actual in-scope disposition through acceptance | Actual generating and receiving sites | per reference flow | Waste and treatment record with quantity basis |
| cp_acceptance | opinion_delivery | accepted_fairness_opinion | Mandate and written-version delivery record | Mandate key, adviser, recipient, scope and constituency, as-of date, approved internal version, written delivery and dated acceptance | Match the delivered written version to board or committee receipt and documented acceptance for the scoped purpose. Retain access-safe references to records. | Item(s) | Once per accepted scope | Scoped engagement through accepted delivery | Adviser and designated corporate recipient | per reference flow | Matched approved version, receipt and acceptance evidence. A linked opinion delivery payment may corroborate the record. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_accepted_opinion` | accepted_fairness_opinion | Count each uniquely scoped written opinion with matching recipient and acceptance once. Treat its oral presentation and superseding versions as one scope. | cp_acceptance and the matched accepted version | Accepted count in Item(s) | `city-office-proxy-2025`, `city-office-raymond-annex-2025` |
| `calc_shared_resource` | Shared physical exchanges | Multiply a finite measured total by the eligible evidenced driver divided by the positive total driver for the same period, asset and activity boundary. Check shares between zero and one and reconcile all attributed quantities to the source total. | Meter, asset or supplier records and matching physical driver | Attributed amount in the exchange unit | `ec-pef-2021` |
| `calc_reference_inventory` | All inventory rows | Group compatible eligible quantities and reconcile overlapping services. Divide each attributed total by the positive matching count of accepted opinions. For one accepted opinion the denominator is 1 Item(s), with the numerator retaining its physical exchange unit. | Attributed exchange totals and accepted opinion count | Exchange quantity per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_mandate | Adviser and recipient roles | Record the bounded question, mandate, role and relevant disclosures. Segregate other mandates and financial relationships. | Engagement scope, authorized role record, conflict disclosure status and privacy-safe cross-references |
| dq_version | Opinion and acceptance | Match the exact written version and as-of date to the corporate body and scope, and verify receipt and acceptance for the assigned purpose. | Dated receipt and acceptance, scoped mandate, approving record and written version reference |
| dq_supplier | Physical use | Record actual sites, amounts, physical drivers, supplier coverage and material exclusions. Distinguish missing evidence from supported absence. | Meter and usage records, supplier scope and reconciled resource ledger |
| dq_privacy | Foreground evidence package | Retain agreed identifiers and coverage metadata without sensitive underlying financial records. Keep financial terms, valuations and fee figures separate from the physical inventory. | Approved evidence index, access and completeness records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Applicable product | Require a commissioned written financial fairness opinion for a particular merger or acquisition, with the addressed constituency, issue, adviser and decision body identified. Separate arranging, financing, management consulting, appraisal and other mandates before claiming applicability. | `unsd-cpc3-71591`, `city-office-proxy-2025` |
| `val_delivery` | Reference event | Require dated evidence of the recipient accepting the matched written version. Document as-of date and scope. A discussion, invoice, other opinion, closing or contingent fee alone does not establish acceptance. | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `city-office-close-2026` |
| `val_roles` | Conflicts and supplier boundaries | Verify who performed each material activity and reconcile financial and resource responsibilities between engagements. Record disclosed roles or interests without inferring independence based on a separate contract. | `city-office-proxy-2025`, `city-office-raymond-annex-2025` |
| `val_inventory` | Measurement and completeness | Require nonnegative finite amounts, compatible units and positive output count before normalization. Reconcile duplicated physical exchanges and withhold completeness when material quantities, rates of use, supplier coverage or exchange identities are unresolved. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of producing and delivering one accepted issue-specific written M&A financial fairness opinion |
| downstream_use | Model a matched purchased opinion through acceptance with compatible role, work period, location and supplier coverage |
| allowed_use | Compare environmental inventories for similarly bounded commissioned opinions with comparable evidence and boundaries |
| excluded_use | Investment recommendations, value or deal-term benchmarking, transaction approval, financial, tax or legal advice, asset or issuer footprints, and general consultancy claims |
| required_metadata | Reference qualifier set, mandate scope, version and dated acceptance, role and supplier coverage records, work period, locations, inventory units and record links |
| required_quality_disclosure | Conflict and role disclosure coverage, resource and supplier exclusions, physical basis of allocation, unresolved measurements and post-acceptance retention |
| update_trigger | Change to commissioned issue, scope, recipient, accepted version, provider role, separate supplied service or material physical evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71591 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 391–392 and connected subclasses 71511, 71512 and 83112](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391) | Places M&A financial advisers in the broader financial consultancy category and distinguishes arranging, financing and management consulting. |
| city-office-proxy-2025 | literature | [City Office REIT, definitive proxy, 8 September 2025, Board deliberations and Opinion of Raymond James, pp. 52–58](https://www.sec.gov/Archives/edgar/data/1593222/000119312525198418/d78875ddefm14a.htm) | Documents actual oral and written delivery, the board's use, payment of the delivery fee, separate JLL opinion, distinct contingent fees and disclosed relationships. |
| city-office-raymond-annex-2025 | literature | [City Office REIT definitive proxy, Annex C, Raymond James letter of 23 July 2025, PDF pp. 185–188](https://d18rn0p25nwr6d.cloudfront.net/CIK-0001593222/b27041f2-9253-40ae-a7e9-fc72ac383625.pdf#page=185) | Verifies the exact written opinion, addressee, as-of scope and provider committee approval. The annex is part of the same definitive proxy. |
| city-office-close-2026 | literature | [City Office REIT Form 8-K, event 9 January 2026, Introductory Note, Items 1.02 and 2.01](https://www.sec.gov/Archives/edgar/data/1593222/000119312526009080/d52082d8k.htm) | Documents the separate later merger closing and the credit agreement discharge. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports the functional unit, boundary, inventory and allocation principles. Supplies no opinion-specific physical amounts. |
