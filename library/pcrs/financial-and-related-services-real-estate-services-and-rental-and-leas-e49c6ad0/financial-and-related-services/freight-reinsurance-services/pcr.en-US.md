---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-reinsurance-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Cargo-only marine quota-share reinsurance protection intervals

## 1. Scope and Applicability

Use this PCR for one reconciled interval of cargo-only proportional protection actually assumed by a reinsurer from a distinct primary cargo insurer. An effective quota-share agreement must cover declarations for ordinary goods in marine transit that the cedant initially insured. Require an agreed reporting interval, at least one eligible declaration with actual risk attachment during that interval, and matched records of effective protection and the interval close. The accepted close can document zero reported losses. Record the date through which claim follow-up is included. A treaty listing, a proposed placement or an interval without attached risk cannot by itself establish this service output.

The New York insurance examination of Mitsui Sumitomo Insurance Company of America as of 31 December 2007 lists a marine cargo obligatory quota-share treaty in the ceded program. It separately describes an adverse-loss development retrocession contract. The examination confirms review of agreements in force and the company's Schedule F reinsurance transactions and refers to supporting risk-transfer evidence at program level. The Samsung Fire & Marine Insurance U.S. Branch examination as of 31 December 2010 separately lists a cargo quota share from cargo excess-of-loss and combined cargo-and-hull cover. Its earlier examination as of 31 December 2005 inspected the branch's original cargo reinsurance contract and reports that subsequent amendments supporting revised limits were unavailable. The two examination years support the cargo boundary and the need for versioned agreements. They do not establish continuity between specific treaty rows or identify a matching declaration-level close.

Separately, the Fifth Circuit opinion at 46 F.2d 925 records Universal Insurance Company's pleaded proportional assumption from the primary insurer, Standard Marine Insurance Company, for cargo actually carried and insured under an underlying open policy. Claimed payments appear in the pleadings recited in that procedural opinion. The later district court opinion at 46 F. Supp. 156 describes how the earlier case was understood procedurally. These records distinguish original cargo insurance from proportional reinsurance and leave individual payments unverified by matching transaction records. The historical dispute and the examination programs are separate examples.

CPC 3.0 subclass 71433 covers reinsurance of freight insurance policies. This PCR covers the narrower cargo-only marine quota-share route. Exclude direct cargo insurance (71333), vessel hull, aviation and other transport reinsurance (71432), fixed property (71434), liability-only protection (71435), nonproportional cover, inseparable mixed cover, retrocession, and the transport or physical handling of goods. Prior insured declarations provide evidence of the scope that attaches. They do not bring original underwriting, shipment operations, repairs or cargo disposal into the reinsurer's inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-reinsurance-services |
| classification_refs | CPC 3.0 71433 Freight reinsurance services, narrower scope |
| covered_products | One reconciled interval of effective cargo-only quota-share protection actually assumed from the original marine cargo insurer for eligible insured declarations |
| excluded_products | Direct insurance, hull or other transport risk, fixed property, liabilities, excess of loss, inseparable mixed cover, retrocession and underlying cargo operations |
| representative_product | One completed and reconciled primary-to-reinsurer cargo-only protection interval with documented attached exposure |
| production_route | Establish agreement and confirm attaching cargo declarations → administer protection and attributable claim follow-up → reconcile and close the declared interval |
| market_state | Actual assumed protection elapsed and reconciled for the agreed period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide and close the declared interval of actually assumed cargo-only marine quota-share protection |
| How much | 1 reconciled protection interval for one declared agreement, cedant, assuming reinsurer and documented exposure scope |
| How well | Match the effective terms, confirmed underlying insured declarations, attached risk and cedant-acknowledged close. Record verified claims status and the physical inventory cut-off. |
| How long or cycle | Declare interval start, end, period close and claim follow-up cut-off. Include attributable preparation, elapsed covered service and close work and identify any separately modeled run-off. |
| reference_flow_link | reconciled_cargo_protection_interval |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled cargo-only marine quota-share reinsurance protection interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Cedant and distinct assuming reinsurer; agreement and revision; original cargo policy class; covered declaration scope; effective period and attachment basis; actual attached risk evidence; provider work sites and period; claims status and cut-off; matched close and cedant acknowledgment; physical inventory and supplier coverage |

Use the native reference unit Item(s) with factor 1. Count the matched agreement–cedant–reinsurer–interval scope once. Multiple treaty declarations, corrections, claim files, accounting entries or installments within the same scope do not increase the count. Require nonoverlapping intervals for the same exposure scope and make coverage differences explicit before comparing model results.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_interval` | reconciled_cargo_protection_interval | Number of items | Item(s) | Count each qualifying scope once using cp_interval_close. Verify actual attached cargo protection and the agreed period close. An interval with zero reported loss can qualify when the status is documented. |
| `measure_electricity` | setup_electricity, administration_electricity, close_electricity | Energy | kWh | Use site- and period-specific metered or physically attributed electricity. Convert 1 kWh to 3.6 MJ if the linked dataset requires it. Reconcile provider and supplier boundaries. |
| `measure_storage` | treaty_object_storage | Occupied data volume over time | GB·h | Sum occupied decimal GB multiplied by elapsed hours for in-scope work on matched provider coverage. Verify included replication. Capacity and data transfer alone do not quantify storage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A distinct primary insurer has initially underwritten eligible marine cargo and the parties have a cargo-only quota-share agreement covering the intended interval. |
| starting_condition_role | Treat underlying primary cargo insurance and carriage as contextual evidence. Include the reinsurer's attributable setup and accepted cargo declaration processing. |
| product_classification_scope | Cargo-only original proportional reinsurance protection provided to a primary cargo insurer through an actually attached, elapsed and reconciled interval |
| recursive_input_rule | Use one scoped agreement and interval key. Record any purchased in-scope work once and reconcile supplied physical exchanges. Keep retrocession as a separate product and disclose it where relevant. |
| upstream_dataset_requirement | Verify service role, period, geographic and physical scope and units. Identify equipment, electricity, storage, network and facilities already included before linking additional inventory. |
| disclosure | State evidenced effective terms by reference, eligible cargo-only scope, interval and attachment coverage, dates of work and close, actual claims status, any open run-off, and gaps in resource coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_attach` | treaty_attachment | Include assuming-side work to establish the matched agreement version, take in declarations, verify underlying policy scope and record actual attachment. Distinguish other treaty sections, underlying primary policy production, and cover subsequently transferred onward. | `unsd-cpc3-71433`, `nydoi-mitsui-2007`, `nydfs-samsung-2005` |
| `sb_administer` | protection_administration | Include attributable monitoring of the agreed period, corrections and actual assuming-side handling of eligible cedant notifications. Include a separately supplied activity only for the share demonstrably performed for the modeled interval. Exclude direct insurer claims work and cargo operations. | `nydfs-samsung-2010`, `fifth-circuit-universal-1931`, `ec-pef-2021` |
| `sb_close` | interval_close | Include reconciliation of attaching declarations, cedant exchange and documented close, with separately attributable claim follow-up through the declared cut-off. Distinguish reported zero losses from unknown status. Record later or open run-off separately and reconcile any later inventory revision. | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `ec-pef-2021` |
| `sb_financial` | all processes | Treat ceded scope, premiums, commissions, claims, reserves, recoveries and collateral as evidence of roles or events. Keep them outside physical exchange quantities and allocation units. Model actual reinsurer resources and covered supplier services. | `nydoi-mitsui-2007`, `fifth-circuit-universal-1931`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| treaty_attachment | Agreement setup and cargo declaration attachment | required | From attributable setup through actual declaration attachment under the agreed interval | Confirm treaty version, eligible original cover and attachment | Matched agreement and accepted declaration records |
| protection_administration | Protected interval administration and claim follow-up | required | Throughout elapsed protection, with claim work only where actual | Administer the cargo-only treaty scope and attribute corrections and actual follow-up | Interval and case activity records |
| interval_close | Reconciliation and cedant-acknowledged close | required | Through dated interval close with a specified claim work cut-off | Reconcile the covered scope, record claims status and close the interval | reconciled_cargo_protection_interval |

Where documented and material, add separate atomic exchanges for attributable network services, hosted computation, serviced premises, specialist administration, travel by actual mode, printing, material and treatment. Check whose responsibility the activity belongs to and the physical coverage of each supplier. Separate assuming-side claim handling from the cedant's direct claims service. Use records to substantiate absence. Retain unmeasured activities and unmatched suppliers as coverage gaps.

### Process: Agreement setup and cargo declaration attachment (`treaty_attachment`)

#### Inputs

##### Product flows

###### Setup and attachment electricity (`setup_electricity`)

Include confirmed low-voltage electricity used for applicable assuming-side agreement setup and declaration work.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured or physically attributed electricity by actual supply site and period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_setup_power`
- Sources: `ec-pef-2021`

###### Hosted cargo declaration processing (`hosted_declaration_processing`)

Include a separately supplied hosted processing service for the assuming-side cargo declarations when the provider unit and supplied scope match.

- Selected flow: Hosted cargo declaration processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count evidenced attributable processing events on the supplier's compatible unit. Record actual correction workload without multiplying protection output.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosted_declaration`
- Sources: `ec-pef-2021`

### Process: Protected interval administration and claim follow-up (`protection_administration`)

#### Inputs

##### Product flows

###### Protection administration electricity (`administration_electricity`)

Include confirmed low-voltage supply for actual treaty work and separately attributable claim follow-up at the reinsurer's sites.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum verified metered or physically attributed quantities and eliminate duplicate device, premises and supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin_power`
- Sources: `ec-pef-2021`

###### Attributed administration workstation (`administration_workstation`)

Include the manufacturing share of an actual desktop workstation used on the eligible treaty work when outside a linked facility or digital supply.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply each device count by eligible active hours divided by evidenced positive lifetime active hours. Record operating electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin_workstation`
- Sources: `ec-pef-2021`

###### Treaty object storage (`treaty_object_storage`)

Include actual separate hosted object storage used for the modeled declarations and interval records beyond any linked service coverage.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum compatible occupied volume-time for the scope, by actual region and interval, and account for replication once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treaty_storage`
- Sources: `ec-pef-2021`

### Process: Reconciliation and cedant-acknowledged close (`interval_close`)

#### Inputs

##### Product flows

###### Reconciliation and close electricity (`close_electricity`)

Include confirmed low-voltage supply used for in-scope reconciliation and the cedant handoff.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum evidenced close work electricity and remove overlap with earlier phases and linked services.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_power`
- Sources: `ec-pef-2021`

###### Close paper (`close_paper`)

Include the actual uncoated office paper used in provider reconciliation or delivery when outside separately supplied printing.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum measured net mass or use documented count, sheet area and actual grammage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Reconciled cargo-only protection interval (`reconciled_cargo_protection_interval`)

Count one completed actual interval with matched evidence of eligible attachment, protection and the cedant-acknowledged close.

- Selected flow: Reconciled cargo-only marine quota-share reinsurance protection interval
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interval_close`
- Sources: `nydoi-mitsui-2007`, `nydfs-samsung-2010`

##### Waste flows

###### Discarded treaty office paper (`discarded_treaty_paper`)

Include this separately tracked paper stream if discarded by the reinsurer within the modeled work interval.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum weighed or traceably attributed paper mass and identify the actual receiving treatment boundary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_paper_waste`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_cargo_only` | Actual attachment and elapsed protection | Attribute recorded dedicated setup, declaration handling, contract administration, associated changes and close work to the actual interval. Subdivide distinct lines, different agreements, direct underwriting, claims work for other intervals and retrocession before allocating common resources. | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `ec-pef-2021` |
| `alloc_physical` | Shared digital or office resources | Use evidenced causal shares of metered electricity, device time, occupied workspace or data volume-time to allocate compatible physical totals. Reconcile shares across the selected interval and other uses. Quota-share participation, ceded value, premiums and claim payments do not measure resource use. | `ec-pef-2021` |
| `alloc_claim_followup` | Claim handling and open run-off | Attribute the reinsurer's actual work to the attached declarations and covered interval. Define the evidence cut-off, identify separately reported later work and prevent double counting of work in subsequent intervals. Require actual status records for zero reported losses or no claims activity. | `fifth-circuit-universal-1931`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_setup_power | treaty_attachment | setup_electricity | Meter and activity ledger | Site, supply interface, meter boundary, interval, kWh and eligible activity | Match actual readings or measured device use to agreement and declaration work. Reconcile overlapping meter scope. | kWh | Each applicable interval | Actual setup and declaration work | Actual assuming-side preparation sites | per reference flow | Meter or device records and dated task coverage |
| cp_hosted_declaration | treaty_attachment | hosted_declaration_processing | Supplier processing ledger | Treaty key, event key, supplier unit, date, region and included functions | Match case-linked event counts and supplier usage and distinguish duplicate or bundled processing. | Item(s) | Each applicable event | Actual in-scope declaration processing | Actual supplier region or site | per reference flow | Accepted coverage of usage metadata and supplied boundaries |
| cp_admin_power | protection_administration | administration_electricity | Meter and administration record | Site, interval, meter boundary, supply interface, kWh, work share and existing supplier inclusion | Check attributable treaty administration and claim activity against actual meter or compatible equipment records and reconcile the total. | kWh | Each measured interval | Actual protected-period administration and attributable follow-up | Actual assuming-side work sites | per reference flow | Meter map and reconciled activity quantities |
| cp_admin_workstation | protection_administration | administration_workstation | Asset and usage register | Device identifier, configuration, eligible work hours, lifetime active hours and covered components | Verify the actual asset and use compatible recorded hours to determine its share. | Item(s) | Each used device | Actual work allocated to the covered scope | Actual equipment sites | per reference flow | Asset, workload and lifetime evidence |
| cp_treaty_storage | protection_administration | treaty_object_storage | Supplier occupancy record | Scope key, region, tier, occupied GB, interval, replication and existing service coverage | Match measured volume-time to the actual provider scope and remove duplicate supplier-included copies. | GB·h | Each occupancy period | Actual in-scope storage through close and the declared cut-off | Actual hosted region | per reference flow | Provider logs and documented replication boundary |
| cp_close_power | interval_close | close_electricity | Meter and close activity ledger | Site, supply interface, interval, kWh and eligible close activity | Match physical readings or attribution to reconciliation and handoff and eliminate overlaps. | kWh | Each included timestamp interval | Actual close and handed-off evidence | Actual close sites | per reference flow | Meter and dated activity records |
| cp_close_paper | interval_close | close_paper | Material-use record | Actual grade, mass or count, area, grammage and print coverage | Weigh or derive used mass from verified stock and print records and reconcile any linked external print service. | kg | Each material use or reconciled period | Actual preparation and delivery | Actual print or use site | per reference flow | Measured quantity or grade and sheet count record |
| cp_close_paper_waste | interval_close | discarded_treaty_paper | Disposition record | Paper grade, mass, date, eligible share, receiver and treatment | Match transfer and measured quantity to the receiving treatment and reconcile with supplied collection services. | kg | Each evidenced waste transfer | Actual in-scope disposition through close | Actual generation and receiving sites | per reference flow | Route and mass measurement evidence |
| cp_interval_close | interval_close | reconciled_cargo_protection_interval | Treaty version, declarations and close record | Scope key, cedant, assuming reinsurer, agreement revision, dates, evidence of original insured declarations, actual attachment, claims status and cut-off, and cedant acknowledgment | Reconcile agreement version, elapsed protection and actual attached declarations to the matching close. Retain access-safe evidence links without reproducing underlying sensitive records or financial terms. | Item(s) | Once per qualifying closed interval | Effective interval and attributable work through verified close and stated claim cut-off | Actual provider sites and cedant handoff | per reference flow | Matched in-force agreement, acceptance and attachment records, claims status and acknowledged close |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_interval_count` | reconciled_cargo_protection_interval | Count each unique and nonoverlapping scope once after matched attachment and elapsed protection and acknowledged close. A documented loss-free interval can qualify. An empty or unverified exposure ledger cannot qualify. | cp_interval_close and matched reconciliation evidence | Completed protection count in Item(s) | `nydoi-mitsui-2007`, `nydfs-samsung-2010` |
| `calc_physical_share` | Shared material exchange | Multiply eligible shared quantity by the documented attributable physical driver divided by the positive compatible total driver. Reconcile shares and quantities to the measured source total. | Matched resource totals and eligible usage ledger | Attributed amount in its native exchange unit | `ec-pef-2021` |
| `calc_reference_inventory` | All inventory rows | Sum compatible attributable quantities once and divide by the positive verified count of reconciled protection intervals. One qualifying interval has denominator 1 Item(s). Retain exchange numerator units and withhold per-interval results for missing denominator evidence. | Reconciled physical quantities and verified completed interval count | Exchange amount per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_roles | Reinsurance and insured cargo boundaries | Confirm a primary insurer, separate accepting reinsurer and cargo-only quota-share agreement version. Separate other lines and retrocession. | Role register and verified agreement reference |
| dq_attachment | Attached interval | Confirm original policies, actual accepted declarations, continuous relevant attachment as documented, and nonoverlapping completed reporting intervals. | Matched agreement and declaration ledger and timeline |
| dq_close | Close and claims coverage | Record close date, acknowledgment, actual claims status and the modeled cut-off. Distinguish zero reported losses, actual follow-up, open work and unknown evidence. | Dated matched close and case status links |
| dq_resources | Physical inventory and disclosure | Use actual sites, compatible units and reconciled supplier scope. Report unresolved coverage and keep identifying cargo, movement or individual claim details outside the life-cycle evidence package. | Meter, device, supplier and authorized evidence records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Eligible product | Require cargo-only proportional reinsurance of initially insured marine cargo from a distinct primary insurer. Verify separate treaty scope and route hull, liability, mixed cover, nonproportional cover, original primary coverage and retrocession to their own boundaries. | `unsd-cpc3-71433`, `nydoi-mitsui-2007`, `nydfs-samsung-2010` |
| `val_close` | Reference unit evidence | Require matched version, actual attachment, elapsed protection and cedant-acknowledged close for the declared interval. Distinguish documented loss-free status from missing claim records. A registry row or a payment record alone cannot establish the close. | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `nydfs-samsung-2005` |
| `val_claims` | Claims follow-up | Require documented responsibility, work and cut-off for included follow-up. Treat historic pleadings as contextual evidence of roles and alleged claim events. Require actual service evidence for an inventory. | `fifth-circuit-universal-1931`, `district-etna-1942` |
| `val_inventory` | Units and coverage | Require finite nonnegative quantities, compatible units, a positive reconciled count and nonduplicated resources. Withhold completeness where material service identity, quantities or supplier coverage are unresolved. Use financial fields only for traceability. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for one reconciled cargo-only marine quota-share reinsurance protection interval |
| downstream_use | Model the assuming-side service when the original insured scope, duration and actual inventory are compatible |
| allowed_use | Compare similarly scoped reconciled intervals after checking duration, declared exposure coverage, claim follow-up boundary and resources |
| excluded_use | Insurance pricing, legal or financial advice, shipment or cargo footprint, hull or direct cargo insurance, retrocession and claim outcome estimates |
| required_metadata | Reference qualifiers, agreement and close provenance, insured scope without identifying cargo, dates, work and sites, supplier boundaries and measured quantities |
| required_quality_disclosure | Claims status and cut-off, run-off treatment, coverage and uncertainty, allocation and supplier overlap, and unresolved exchanges |
| update_trigger | Change to covered scope, agreement version, interval, attachment, close, claims cut-off, supplier coverage or material inventory evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71433 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 388 and subclass 71333](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | Identifies freight reinsurance and adjacent transport, property and liability classes and distinguishes direct freight insurance. |
| nydoi-mitsui-2007 | official_guidance | [New York insurance examination of Mitsui Sumitomo Insurance Company of America, as of 31 December 2007, §2.C, printed pp. 10–12, PDF pp. 12–14](https://www.dfs.ny.gov/system/files/documents/2022/01/20362f07.pdf#page=13) | Documents ceded marine cargo obligatory quota share, separate retrocession and examination of effective agreements, Schedule F and risk-transfer support at program level. |
| nydfs-samsung-2010 | official_guidance | [NYDFS examination of Samsung Fire & Marine U.S. Branch, as of 31 December 2010, §2.C, printed pp. 7–8, PDF pp. 9–10](https://www.dfs.ny.gov/system/files/documents/2022/01/38300f10.pdf#page=9) | Distinguishes cargo quota share from cargo excess and combined cargo and hull and records review of in-force cessions and filed transactions. |
| nydfs-samsung-2005 | official_guidance | [New York insurance examination of Samsung Fire & Marine U.S. Branch, as of 31 December 2005, §2.C, printed pp. 7–8, PDF pp. 9–10](https://www.dfs.ny.gov/system/files/documents/2022/01/38300f05.pdf#page=10) | Records an original cargo contract in the ceded program and the examiner's finding that subsequent amendments were unavailable. |
| fifth-circuit-universal-1931 | literature | [Fifth Circuit opinion, 46 F.2d 925, pp. 925–927 and paragraphs 6–11](https://openjurist.org/46/f2d/925/universal-ins-v-old-time-molasses-co) | Records the pleaded primary insurer and reinsurer roles, proportional cargo cover and alleged payment. The appellate disposition is procedural. |
| district-etna-1942 | literature | [Federal district court opinion, 46 F. Supp. 156, p. 158](https://hallapproved.com/pa/cases/federal/district/1942/8872516/) | Corroborates the historical procedural characterization of the earlier case. Supplies no independent payout evidence. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports the reference unit, boundary, resource inventory and physical allocation. Supplies no treaty-specific amounts. |
