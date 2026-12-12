---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-electricity-distribution
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Brokerage of non-domestic electricity supply on Great Britain's distribution networks

## 1. Scope and Applicability

Apply to one paid placement of a non-domestic electricity supply contract for one metered import supply point at a site in Great Britain. An authorized intermediary arranges the sale between a business customer and a separate electricity supplier through a local distribution system operated by a third party. A supplier switch and a brokered renewal are eligible when the start of the contracted term and the fee are evidenced for that point. CPC 3.0 85682 includes brokerage or agency that arranges sales via power distribution systems operated by others. This PCR covers a narrower subset limited to completed non-domestic single-point placements in Great Britain. Exclude domestic supply, multi-point placements without a verifiable one-point service record, physical distribution, transmission-capacity intermediation, generation, wholesale trading for own account, gas, and stand-alone advice. Sources `unsd-85682`, `uk-electricity-act`, `ofgem-tpi` and `ofgem-distribution`.

In *Weardale v Engie*, Weardale purchased electricity for its commercial premises in Crook, Bishop Auckland. The judgment identifies Utilitywise as the broker for four contracts and Ideal Energy and Fuels for the fifth, records Engie as the seller, and describes advance commission payments and later reconciliation to consumption. It records a live fifth contract at judgment and distinguishes Ideal's initial negotiating authority from the subsequent power to enter a contract before the fifth placement. The judgment says the series involved two meters. Ofgem's 2016 supply-licence extension confirms Engie's licensed seller role and the regional distribution evidence supports the route through North East England's local distribution system. This regional evidence establishes neither the serving distributor for either specific meter nor the join of one contract, MPAN, effective supply start and payment. Collect those records for each modeled placement. Sources `weardale-engie`, `ofgem-engie-supply`, `npg-northeast`, `ofgem-distribution` and `elexon-mpan`.

In *Expert Tooling v Engie*, the Court of Appeal records Utilitywise's actual appointment, Engie's electricity sale arrangements for the customer's North East England premises and actual advance commission on the supply contracts. The Supreme Court subsequently allowed the appeal by consent and entered judgment for Expert Tooling. Both cases establish actual commercial arrangements and illustrate why authorization to negotiate or sign, fee disclosure and actual payment require separate evidence. Historical commission terms and disputed disclosures are case facts. Establish the actual contract terms, disclosure requirements and any dispute-scheme eligibility for the customer class and applicable date from the governing records. Sources `expert-hearing`, `expert-appeal`, `expert-supreme`, `ofgem-tpi` and `ofgem-licence`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-electricity-distribution |
| classification_refs | CPC 3.0 85682, Intermediation services for electricity distribution (narrower scope) |
| covered_products | Authorized and paid brokerage of one electricity supply contract or renewal that has commenced for one non-domestic metered import supply point in Great Britain |
| excluded_products | Domestic or unverified multi-point service, physical electricity generation, transmission or distribution, direct electricity resale, transmission capacity exchanges, gas, quote-only advice, free referrals and failed leads as finished output |
| representative_product | One activated and fee-reconciled single-point electricity brokerage placement |
| production_route | Confirm authority and supply point → obtain and communicate offer → secure documented acceptance → verify start of supply term → reconcile the attributable brokerage fee |
| market_state | Independent supplier's term started at the matched import point and the intermediary's placement fee is documented, paid or retained, and reconciled through the declared cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange and close an authorized electricity sale by a separate supplier for a business customer at one metered distribution-connected import supply point in Great Britain |
| How much | One qualifying contract placement for one supply point and one effective term |
| How well | Match actual authority, customer acceptance or an authorized signature, independent supplier activation for that point, distributor identity and the positive paid or retained fee attributable to the same placement. Record fee and disclosure evidence separately from signing authority. |
| How long or cycle | From attributable intake and placement work to supplier activation and fee reconciliation through the declared cutoff. Attach later corrections to the originating placement. Include attributable shared work and unsuccessful eligible attempts in a defined cohort. |
| reference_flow_link | `activated_placement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Activated and fee-reconciled single-point electricity brokerage placement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Business customer and eligibility class; intermediary and authority scope and dates; licensed supplier as seller and risk holder; serving distributor and distribution route; coded non-domestic site and MPAN or controlled linkage; switch or renewal with agreement version and effective term; supplier activation date and evidence; fee payer and form with disclosure and payment and adjustment references; service locations and digital delivery mode; cohort window and cutoff |

The count unit is the service delivered for a matching contract, import point and term. A quote, tariff line, broker invoice, meter replacement, contract amendment or periodic fee payment does not add a count. The item property and unit group identify the measurement basis. A scoped exchange UUID requires separate confirmation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| placement_count | reference product | Number of items | Item(s) | Count one unique qualifying placement key after the criteria in cp_placement are satisfied. Keep a supplier-confirmed renewal as a distinct term only when separate brokerage and a matched fee are evidenced. |
| broker_electricity_mj | office_power; owned_host_power | Net calorific value | MJ | Convert measured intermediary electricity using 1 kWh = 3.6 MJ. Preserve actual resource site, electricity supply and voltage. Client billed kWh are fee evidence only. |
| equipment_mass | workstation; retired_workstation | Mass | kg | Use configuration-specific equipment mass or receiving waste weight. Multiply by the evidenced fraction of lifetime use attributable to the service cohort. |
| compute_time | purchased_compute | Time | h | Use actual attributed instance-hours by configuration and region. Divide instrumented instance-minutes by 60 when needed. Match the vendor service inventory and avoid extra electricity for its included layers. |
| storage_time | purchased_storage | Storage capacity-time | GB h | Integrate attributed storage capacity over time by tier and location. Record reported units and convert using bytes and decimal GB consistently. |
| transfer_volume | purchased_transfer | Transferred data volume | GB | Convert evidenced transferred bytes to decimal GB by dividing by one billion. Preserve direction, path and coverage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A Great Britain non-domestic customer requests an electricity procurement placement for a defined metered import point and authorizes a separate broker to act within an evidenced scope. |
| starting_condition_role | Include the intermediary's attributable intake, authorization and point checks, quote comparison, communications, submission, activation follow-up and fee closure. Include measured enabling resources and attributable unsuccessful pursuit work. |
| product_classification_scope | Fee-paid authorized brokerage of an activated electricity sale for one non-domestic import point on another operator's local distribution system in Great Britain, a subset of CPC 3.0 85682 |
| recursive_input_rule | Include each purchased technical service once at its matched coverage, or replace it with a disaggregated physical inventory. Identify and document overlaps and uncovered layers. |
| upstream_dataset_requirement | Match actual operating site, electricity market, voltage, time, hardware and vendor service configuration, geographic region and unit. Record a gap where a material service boundary or identity cannot be verified. |
| disclosure | Identify evidence for customer eligibility, actor roles and point routing, authority, start and fee records, plus matched resource dates, direct and shared attribution, implementation scope and omissions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_roles | eligibility and physical boundary | The customer buys electricity under its contract with the licensed supplier. The serving distribution network operator (DNO or IDNO) transports the electricity on its network. The broker arranges the sale without taking title, delivering power, taking volume or tariff risk as a reseller, or operating the distribution network. Establish each function from actual agreements, supply point and network records. The host region or a supplier invoice by itself does not resolve the actual network connection. Exclude customer consumption and generation, transmission, wires, metering assets and losses for the arranged supply. | unsd-85682; uk-electricity-act; ofgem-tpi; ofgem-distribution; elexon-mpan |
| b_closure | authority, offer and activation | Scope the customer's dated authority by site, commodity and powers. Require the customer to accept when the mandate only permits gathering data or negotiating. For a switch verify the effective supplier appointment and metered import activity for the contracted term. For a same-supplier renewal use supplier confirmation of the new effective term and first in-term metered billing or settlement at the same point, since an appointment change may be absent. A proposed start or signature alone does not close a placement. | weardale-engie; expert-appeal; elexon-mpan; elexon-metering |
| b_fee | consideration and separately supplied services | Trace the distinct brokerage fee under terms and disclosure applicable to the transaction. Match direct fee or supplier commission evidence to actual payment or retention, net of relevant credits recorded at cutoff. Preserve advances, later reconciliations, repayments and disputes as linked events. Quote rates, client metered electricity, tariffs, taxes, standing charges and distribution use-of-system charges only support account reconciliation. Isolate ancillary energy management, gas, stand-alone consulting and post-placement account services beyond closeout. A bundle without an evidenced service and resource split is outside this method. | weardale-engie; expert-appeal; expert-supreme; ofgem-tpi; ofgem-licence; ofgem-distribution |
| b_resources | broker resources and purchased technical operations | Include attributable on-site and remote workplace activity and equipment, actual hosting, data retention, communications and vendor resources used for placement. Allocate intermediary office electricity separately from the customer's arranged supply. Screen separately for space heat, cooling water, backup-generator fuel, refrigerant leakage, telecommunications, printing, travel, electronic waste and other material resources. Represent each applicable exchange separately. A vendor fee or billing event alone establishes neither physical usage nor embedded lifecycle coverage. | ghg-product; gsf-sci |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| qualify | Qualify the customer mandate and distribution point | required | Establish actual point and role evidence before placing the contract | intake and eligibility | per reference flow |
| arrange | Obtain and route the offer | required | Attribute the relevant search, quotation, negotiation and submission tasks | intermediation activity | per reference flow |
| close | Confirm effective supply and reconcile the brokerage fee | required | Join the authorization, concluded contract, effective supply and paid fee | final placement output | per reference flow |
| support | Provide broker workplace and digital resources | required | Include disjoint resource boundaries of the actual broker and its technical suppliers | dedicated and shared resources | per reference flow |

### Process: Qualify the customer mandate and distribution point (`qualify`)

Retain scoped authority, the independent supplier and distribution network roles, import point and customer class. Use coded links to point records.

### Process: Obtain and route the offer (`arrange`)

Retain the actual quote version, negotiation, contract acceptance and transfer or renewal request. Link abandoned offers, retries and corrections to the originating request. These are operating records for activity attribution.

### Process: Confirm effective supply and reconcile the brokerage fee (`close`)

#### Outputs

##### Product flows

###### Activated brokerage placement (`activated_placement`)

Count once when the authorized arrangement has commenced, the point and supplier have been reconciled, and the actual net broker fee earned through the cutoff is positive, paid or retained and evidenced. A fully reversed, ineffective, unpaid, unverified or unresolved placement contributes no count at the cutoff.

- Selected flow: Activated and fee-reconciled single-point electricity brokerage placement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_placement`
- Sources: `unsd-85682`; `weardale-engie`; `expert-appeal`; `ofgem-tpi`; `elexon-metering`
- Range: Defined count for one qualifying placement
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `unsd-85682`; `elexon-metering`

### Process: Provide broker workplace and digital resources (`support`)

#### Inputs

##### Product flows

###### Broker workplace electricity (`office_power`)

Collect attributable electricity for the actual brokerage workplace, including remote work where material. Include measured office overhead distinct from vendor and customer electricity.

- Selected flow: Broker workplace electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributed workplace electricity in MJ per reference flow from cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product`; `gsf-sci`

###### Intermediary-controlled hosting electricity (`owned_host_power`)

Use where the intermediary operates hosting and electricity sits outside the workplace measurement. Quantify facility overhead once and add material hardware and other layers separately if outside its energy boundary.

- Selected flow: Intermediary-controlled hosting electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributed facility electricity in MJ per reference flow from cp_host.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `gsf-sci`

###### Portable computer manufacture share (`workstation`)

Represent the broker's actual portable workstation configuration. Split other attributable device types into their own exchanges. Omit duplicative device manufacture where already covered by a matched purchased service.

- Selected flow: Portable computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed net equipment mass in kg per reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci`; `ghg-product`

###### Purchased virtual compute service (`purchased_compute`)

Use for attributable configured virtual instance runtime actually purchased for the brokerage workflow. Match the cloud inventory's service boundary. An indivisible software service requires a separately evidenced unit and exchange rather than reusing this instance row.

- Selected flow: Purchased virtual compute instance service
- Flow property / unit: Time / h
- Amount rule: Attributed configured instance-hours per reference flow from cp_compute.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `gsf-sci`; `ghg-product`

###### Purchased hosted object storage (`purchased_storage`)

Use for separately evidenced object storage supporting the brokerage workflow. Reconcile backups and replicas with the specific provider tier and allocations.

- Selected flow: Purchased hosted object storage service
- Flow property / unit: Storage capacity-time / GB h
- Amount rule: Attributed decimal GB h per reference flow from cp_storage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `gsf-sci`; `ghg-product`

###### Purchased outbound data transfer (`purchased_transfer`)

Use for an evidenced separate outbound delivery of brokerage files and records or equivalent data. Split uncovered material communications into distinct exchanges and preserve non-overlapping network boundaries.

- Selected flow: Purchased outbound data transfer service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributed decimal GB per reference flow from cp_transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transfer`
- Sources: `gsf-sci`; `ghg-product`

#### Outputs

##### Waste flows

###### Retired portable computer (`retired_workstation`)

Attribute actual traceable retirement events where relevant. Check whether the matched equipment inventory already includes treatment.

- Selected flow: Discarded portable computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed retirement mass in kg per reference flow from cp_retirement.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product`; `gsf-sci`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | brokerage, other activities and vendor inputs | Subdivide dedicated workload and meter data first. Use task logs and supplier scopes to set apart gas, consulting, separate ongoing services and any supplier or network work. Where services share resources, use an evidenced resource driver with the same period and beneficiaries as the resource pool. An inseparable or unexplained material layer remains unresolved. Broker fee, customer kWh, electricity spend and number of bills establish neither a resource share nor the reference output. | ghg-product; ofgem-tpi; ofgem-distribution |
| a_driver | shared workplace, equipment and digital resources | Use matched measured draw and runtime for office devices and hosting electricity, evidenced facility-use shares for shared office overhead, and attributed equipment use over supported lifetime. For comparable pools use configuration and load-adjusted instance time, storage capacity-time and data volume on the matched path. Calibrate task and event proxies by actual effort or load and test material allocations against another plausible driver. Reconcile eligible, other-service, idle and unknown shares to each source pool. | ghg-product; gsf-sci |
| a_attempts | eligible requests and exceptions | Assign repeat quotes, objections, corrections and supplier submission retries to the original request. Keep the attributable load of failed, cancelled, rejected and unverified cases intended to deliver the scoped service in the matched cohort, with zero outputs. Where an adopted cohort still contains work without a case key, include its evidenced share as pooled enabling activity and disclose unclassified residuals. | ghg-product; weardale-engie; expert-appeal |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_placement | close | activated_placement | mandate, supplier registration or billing and paid fee ledger | coded party, case and site keys; MPAN and distributor; authority scope and dates; executed offer and term; effective supply and meter evidence; fee basis, disclosure, receipt, retention, credits, disputes and cutoff | Join the signed authority, accepted contract, supplier confirmation plus point-linked consumption or settlement showing start, and case-linked payment or retention. Check supplier and distribution register against the same point and distinguish switch from renewal. Record actual adjustments and substantiated links to any batch commission. | Item(s) | each request, activation and attributable fee event | eligible intake window and follow-up through cutoff | actual Great Britain business site, import MPAN and actors | per reference flow | redacted case, registration, seller and fee records with reproducible joins |
| cp_work | arrange | placement workload | time, communication and task logs | case, service tag, site, duration, measured load, comparable event count, eligibility, retry and disposition | Tag qualifying work and associated attempts in parallel with observations of other services and overhead. Reconcile a representative sample to the full pool and preserve the method for estimates or unclassified events. | min | each task or representative sampled interval | observation window and matched closeout follow-up | all contributing offices, remote teams and vendors | reconcile disjoint task shares by pool | workload and meter alignment and sample coverage |
| cp_office | support | office_power | calibrated meters and workplace logs | site, voltage, supply market, metered boundary, kWh, period, dedicated use, device or facility driver and beneficiaries | Use direct submeter evidence where available. Reconcile attributable shared workplace draw to its parent meter, covering remote work where material with separate defensible records. | kWh | each meter and observation period | matched observation and follow-up | actual broker workplaces | per reference flow | meter, facility and use reconciliation |
| cp_host | support | owned_host_power | hosting and facility meters | site, supply and voltage; facility and IT electricity; shared load; included layers and power usage effectiveness | Prefer measured facility load. Use verified same-site and same-period power usage effectiveness only when IT-only metering omits facility overhead. Reconcile separate meters to avoid counting workplace or purchased vendor energy twice. | kWh | each metered period | matched operations, provisioning and follow-up | intermediary-controlled hosting locations | per reference flow | site and meter boundary, overhead evidence, measured and estimated layers |
| cp_assets | support | workstation | equipment and use records | configuration, net mass, own or vendor scope, service life, use per activity and all lifetime beneficiaries | Use measured mass or configuration-specific verified mass. Trace use shares to task or capacity records and document useful life and any modelled residual. | kg | each asset configuration and use period | supported asset service life and cohort use | brokerage equipment sites | per reference flow | mass, use reconciliation and lifetime evidence |
| cp_compute | support | purchased_compute | supplier configured instance logs | workload tag, configuration and reserved and active times, region, associated hardware, operating electricity and overhead coverage | Reconcile recorded use and relevant reserved capacity to the vendor pool; use a matching vendor dataset or underlying resource inventory, with excluded layers documented. | h | each usage and vendor reporting interval | comparable work, support and follow-up | actual vendor regions | per reference flow | usage exports and vendor boundary match |
| cp_storage | support | purchased_storage | supplier capacity and retention logs | object or account tag, bytes, time, tier, region, copies, backups, shared tenants and coverage | Integrate tagged and allocated same-tier bytes over hours. Verify that replicas and retention are accounted for once across provider and separate service layers. | GB h | each usage and vendor reporting interval | attributable retention through cutoff | actual storage regions | per reference flow | capacity-time export and coverage reconciliation |
| cp_transfer | support | purchased_transfer | supplier network logs | path, direction, region, timestamp, bytes, case or service tag and segment coverage | Sum matched outbound bytes including relevant retries, and check overlapping storage and compute service paths. Document additional separately purchased material paths. | GB | each usage and vendor reporting interval | matched observation and follow-up | actual network and vendor regions | per reference flow | supplier usage, distinct segment and unit |
| cp_retirement | support | retired_workstation | equipment retirement records | device and treatment scope, net waste kg, transfer date, receiving party and lifetime use | Match actual handover and treatment with the equipment use ledger. Split removed components where material and avoid duplicate charges to embedded treatment. | kg | each retirement | actual retirement reconciled with attributable service-life use | equipment and treatment sites | per reference flow | asset-linked waste receipt and weight or supported waste mass |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_placement | activated_placement | Deduplicate across case identifiers for the same executed electricity agreement, contracted supplier, coded MPAN and effective term. Link successive offers, replacement case records and adjustments to that placement. Match mandate, acceptance and supplier evidence of commenced sales at that point. Reconcile pure brokerage consideration and payment or retention net of identified credits and chargebacks. For a usage-linked fee, check documented rate against the billed consumption interval and adjustments solely for fee reconciliation. | cp_placement | Item(s) per reference flow | elexon-metering; weardale-engie; expert-appeal; ofgem-tpi |
| allocate_resources | shared pools | Directly assign measured quantities first. Multiply each remaining shared pool by the qualifying driver divided by the compatible driver for all beneficiaries in that pool. Add dedicated quantities and record residuals. Apply 3.6 MJ/kWh to attributable electricity. Apply evidenced lifetime-use fractions to matching manufacture and end-of-life mass. | cp_work; cp_office; cp_host; cp_assets; cp_retirement | attributed resources in physical units | ghg-product; gsf-sci |
| digital_usage | purchased_compute; purchased_storage; purchased_transfer | Sum attributable instance-hours by configuration and region, integrate compatible storage in decimal GB h, and sum decimal GB by outbound path. Reconcile vendor layers, reservation, retention, copies and transfer coverage across exchanges. | cp_work; cp_compute; cp_storage; cp_transfer | h, GB h or GB for the corresponding exchange | gsf-sci; ghg-product |
| cohort_mean | repeated placement inventory | Choose comparable eligible requests by intake date and follow the same cohort to the declared cutoff. Divide each attributed resource total, including intended but unsuccessful work, by the verified positive count N of eligible completed placements in that cohort. A zero denominator cannot yield an intensity. Report unsettled and delayed cases and their follow-up effect separately. Where there is direct single-case data, additionally apply the evidenced share of relevant shared and unsuccessful service activity from the matched cohort. | cp_placement; cp_work; cp_office; cp_host; cp_assets; cp_compute; cp_storage; cp_transfer; cp_retirement | resource quantities per reference flow | ghg-product; gsf-sci |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | activated_placement | Retain reproducible joins under controlled records and use redacted or pseudonymous references in shared datasets. A judgment, tariff sheet, regional network map, signed offer or fee schedule alone cannot establish closure for a specific point. Record gaps in current evidence and defer unsupported outputs. | cp_placement |
| dq_resources | workplace and vendor inventory | Report reference period, measured versus estimated quantities, driver coverage and sensitivity, allocated and missing supplier layers, site and geographic differences, cutoffs and any unresolved identity. Exclude unsupported default quantities and preserve irreducible material gaps. | cp_work; cp_office; cp_host; cp_assets; cp_compute; cp_storage; cp_transfer; cp_retirement |
| dq_compare | cohort and workload | Report switch versus renewal, manual versus self-service workload, required disclosure, completion and failure counts, and separately purchased boundaries. Stratify materially different placements before taking the ratio. | cp_placement; cp_work |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_roles | applicability and actor evidence | Verify the distinct intermediary, customer, licensed seller and serving distributor for the actual import MPAN. Verify a real distribution connection and reject title-taking or risk-bearing electricity resale, direct transmission offtake and other excluded services. Check that gas and other bundled work have been subdivided. | unsd-85682; uk-electricity-act; ofgem-distribution; elexon-mpan |
| v_close | authorized placement and consideration | Verify that the mandate scope and date cover the broker's acts, that the correct party accepted, and that the applicable disclosure evidence and any required qualification records match the transaction. Verify the supplier started the agreed term for the same point, metered activity under that term, and a matched positive payment or retention net of adjustments at cutoff. Reject unresolved proof of authority, active supply, required disclosure or fee. Never use litigation summaries to assert a case met the model's closure requirements. | ofgem-tpi; ofgem-licence; elexon-metering; weardale-engie; expert-appeal; expert-supreme |
| v_count | reference flow and cohort | Confirm positive completed counts and matched observation and follow-up. Confirm that repeated bids, replacement documents and fee events create no duplicate output, and that effort for intended but unsuccessful work remains in the numerator. Demand a distinct brokered term and fee before counting a renewal. | ghg-product; weardale-engie; expert-appeal |
| v_resources | inventory, upstream links and allocation | Reconcile direct and shared amounts with observed pools and supplier coverage. Check convertible physical units and each operating site, object or network path. Verify no customer electricity or physical distribution flows entered the broker inventory, no vendor layer is counted twice, and missing quantities and identities remain explicit. | ghg-product; gsf-sci; ofgem-distribution |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of one activated and fee-reconciled placement of Great Britain non-domestic electricity supply at one distribution-connected import point, with matched upstream links |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Represent a comparable paid brokerage service with matched actors, mandate, point closure, workload, geography and included resource boundaries |
| excluded_use | Physical electricity supply or grid inventory, carbon intensity of customer electricity, alternative procurement rates, carbon savings, client spend proxy, unrelated energy management or broad utility brokerage |
| required_metadata | Reference qualifiers, point and case evidence references, comparison cohort and disposition, date and cutoff, observed service modes, supplier boundary, allocations and missing scope |
| required_quality_disclosure | Measured and estimated quantities, relevant unverified private joins, unresolved exchange and supplier layers, accounting coverage and sensitivity |
| update_trigger | Changes in brokerage, disclosure, registration, fee or closure practice, equipment or vendor route, allocation drivers, service workload or material inventory evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-85682 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 454, class 8568 and subclasses 85681–85683; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Arranging electricity sales via distribution systems operated by others and separation from transmission and gas intermediation |
| weardale-engie | official_guidance | County Court in Leeds, Weardale Entertainments Ltd and Andrew Smith t/a Q Tan v Engie Power Ltd, J80LS108, 5 March 2024, pp. 2–6, paras. 4–19, especially para. 11 nn. 4–5 and para. 12; pp. 16–17, paras. 49–51; https://www.judiciary.uk/wp-content/uploads/2024/04/Weardale-v-Engie.pdf#page=2 | Crook business site, actual sales, two meters, named brokers and supplier, scoped authority and actual commission method; no private point-level join or modelled inventory |
| expert-hearing | official_guidance | Courts and Tribunals Judiciary, Expert Tooling and Automation Ltd v Engie Power Ltd, 31 January 2025, hearing summary; https://www.judiciary.uk/live-hearings/expert-tooling-and-automation-ltd-claimant-appellant-v-engie-power-ltd-defendant-respondent/ | Identifies actual electricity procurement through Utilitywise and commission paid by Engie |
| expert-appeal | official_guidance | Court of Appeal, Expert Tooling and Automation Ltd v Engie Power Ltd [2025] EWCA Civ 292, 21 March 2025, paras. 10–26 and 69–71; https://www.wilberforce.co.uk/wp-content/uploads/2025/03/Expert-Tooling_ewca_civ_2025_292.pdf#page=3 | Contracting authority, the electricity contracts for North East England premises, actual paid advance commission and its consumption-linked reconciliation and disputed disclosure; no broker input quantities |
| expert-supreme | official_guidance | UK Supreme Court, UKSC/2025/0055, Decision on allowing the appeal against the Court of Appeal; https://www.supremecourt.uk/news/decision-on-allowing-an-appeal-against-court-of-appeal | Subsequent consent order allowing the appeal and giving judgment for Expert Tooling |
| uk-electricity-act | official_guidance | Electricity Act 1989, s. 6(1)(c)–(d) and (2), licensing of distribution and supply; https://www.legislation.gov.uk/ukpga/1989/29/section/6 | Distinct licensed roles of network distribution and supply |
| ofgem-tpi | official_guidance | Ofgem, Third Party Intermediaries, sections on paying for a TPI's services, consumer protection and advice and support; https://www.ofgem.gov.uk/guidance/third-party-intermediaries-what-your-microbusiness-needs-know | Energy supply contract with seller, broker role, direct and supplier-paid fees, fee information and dispute-scheme context |
| ofgem-licence | official_guidance | Ofgem, Non-domestic market review decision, 2024, electricity licence modification notice and small business commencement notice, SLC 7A and SLC 20; https://www.ofgem.gov.uk/decision/non-domestic-market-review-decision | Supplier obligations and effective dates for extending third-party fee disclosure to non-domestic customers and dispute-scheme protections to small businesses; apply the terms governing the specific transaction date and customer class |
| ofgem-distribution | official_guidance | Ofgem, DCP328 decision, 12 July 2023, pp. 1–2, background and distribution use-of-system charges; https://www.ofgem.gov.uk/sites/default/files/2023-07/DCP328%20Decision%20Letter.pdf#page=1 | Regional DNOs, additional network and private network arrangements, distribution role and separate supplier charging |
| ofgem-engie-supply | official_guidance | Ofgem, Notice of grant of an extension of an electricity supply licence to Engie Power Limited, 9 September 2016; https://www.ofgem.gov.uk/publications/engie-power-limited-notice-grant-extension-electricity-supply-licence | Engie Power Limited's documented authorization to supply electricity to Great Britain premises |
| npg-northeast | handbook | Northern Electric Distribution Ltd, Connection Charging Methodology and Statement, April 2008, distribution area map including Bishop Auckland; https://www.ofgem.gov.uk/sites/default/files/docs/2008/06/nedl-statement-11-april-2008---track-changed-for-0010_0.pdf#page=8 ; Northern Powergrid, Open Data tutorial, North East licence area; https://northernpowergrid.opendatasoft.com/pages/tutorial_page/overview | Operator's documented North East licence area around the Crook site; regional evidence requires the MPAN-level distributor record for a particular point |
| elexon-mpan | official_guidance | Elexon, MSID and MPAN Guidance V4.0, MPAN and MSID definitions and composition; https://bscdocs.elexon.co.uk/bsc-module/guidance-notes/msid-mpan-guidance | Import point identity and linkage to distributor data; validate with the actual point-level record |
| elexon-metering | official_guidance | Elexon, Balancing and Settlement Code section L v24.0, metering and connection-date definitions; https://bscdocs.elexon.co.uk/bsc-module/bsc/bsc-section-l-metering/v-24-0/id-636a2a04398f0b000807cf0d | Effective supply and metering context; obtain supplier point evidence under the arrangements in effect on the transaction date |
| ghg-product | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9 and 11; https://ghgprotocol.org/product-standard | Unit of analysis, attributable resources, boundary, data quality, allocation and uncertainty disclosure |
| gsf-sci | standard | Green Software Foundation, Software Carbon Intensity v1.1.0, sections on software boundary, energy and embodied emissions; https://sci.greensoftware.foundation/ | Technical accounting coverage for actual digital equipment, provisioned capacity, use and allocation; supplies no foreground amounts |
