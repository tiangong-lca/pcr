---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-porcelain-and-ceramic-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First electric bisque firing service for customer-owned stoneware ornaments

## 1. Scope and Applicability

This PCR covers a separately paid workshop service that converts already formed, completely dry, unglazed ornamental greenware of one declared commercial stoneware clay body into newly fired, unglazed ceramic ornaments. The workshop performs the first electric bisque firing at one site. The customer owns the physical pieces before intake, during firing and at the first documented handback of the cooled, accepted bisque ware. A non-toy statuette made for display is a representative article. The first firing irreversibly hardens the formed body into a ceramic article. The accepted unglazed state can itself satisfy the service order. A later glaze firing is optional and outside the declared service.

CPC 3.0 subclass 88534 refers to Division 88, which covers outsourced manufacturing of inputs owned by another unit and values the service by the fee. ISIC Rev. 4 class 2393 includes making statuettes and other ornamental ceramic articles. CPC 3.0 goods subclass 37222 identifies the non-structural ornamental article family. That goods context supports the activity boundary for the newly fired article. The PCR covers a narrower service under 88534. The service quantity measures successful conversion and the physical pieces remain in the owner's custody accounting. [unsd-cpc30-ceramic], [unsd-isic4-ornamental], [unsd-cpc30-ornamental].

Georgies uses a separate greenware-to-bisque intake entry with clay body and piece count, publishes firing charges and provides for collection. Viva lists electric bisque and separately offers custom firing for ready work with identified clay. Atelier Yuniku explicitly offers external stoneware bisque with payment and collection and also accepts less-than-dry stock on terms outside this PCR. Pottery Embassy separately prices first firing for outside makers' ornaments and requires completely dry greenware. Clay&Nature independently charges for electric bisque firing of fully dry, externally made pieces and lists a separate glaze service. These offers evidence the commercial route. Each application needs its own retained-title evidence, paid order, dry intake, kiln event, inspection and actual first handback record. [georgies-bisque-intake], [georgies-custom-firing], [viva-electric-bisque], [yuniku-stoneware-firing], [embassy-ornament-firing], [clayandnature-dry-electric].

Exclude provider-owned goods, kiln-only or self-service hire, workshop membership and classes, clay preparation, forming or a separate drying operation after receipt, glazing and all later firings, repairs, off-site transport and use. Exclude porcelain, earthenware, unknown or mixed bodies within the order, tableware, toys, jewellery, sanitary and dental articles, technical ceramics, refractories, bricks, tiles and other construction products. The route covers an electric workshop and one hardening event per accepted article. [unsd-isic4-ornamental], [unsd-cpc30-ceramic], [embassy-ornament-firing].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-porcelain-and-ceramic-product-manufacturing-services` |
| classification_refs | The manifest records the narrower relationship. The canonical classification mapping governs acceptance. |
| covered_products | Paid first electric bisque firing of independently owned, formed, completely dry and unglazed non-toy stoneware ornaments of one declared commercial body. |
| excluded_products | Provider-owned goods, kiln access and tuition, separately performed forming or drying, glaze or repeat firing, other body families and non-ornamental or specialist ceramics. |
| representative_product | One pattern of customer-owned stoneware statuette, first fired and handed back as accepted, cooled, bare bisque ware. |
| production_route | Documented dry receipt, electric first firing, actual cooling, inspection and first accepted workshop handback. |
| market_state | Completed separately paid conversion service with continuous customer title and a workshop handback record for the accepted bare bisque ornaments. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completion of the paid first electric bisque firing of customer-owned, dry formed stoneware ornaments. |
| How much | Service for 1 kg net of accepted, cooled, unglazed ornament bisque at first workshop handback. |
| How well | Verify identified original pieces and the agreed bisque state, intactness and other documented order acceptance criteria at handback. |
| How long or cycle | The matched single-site order cohort from dry receipt through first accepted handback, with failed attempts and inventory at closeout reconciled. |
| reference_flow_link | `bisque_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First electric bisque firing service for customer-owned stoneware ornaments |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | workshop and period; owner and continuous title evidence; actual order and separate fee receipt; clay body designation and lot; piece IDs and ornament configuration; dry formed unglazed intake and first electric bisque event; agreed acceptance criteria; accepted net cooled mass and separate piece count; handback date and authorized recipient; shared batch attribution; reject and residual disposition |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_bisque_mass` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh only the unique accepted cooled ornaments handed back in the matched cohort, using a checked scale and recorded tare. Remove packing, supports, rejected pieces, stock and later-glazed mass from the denominator. |
| `matched_state_mass` | Intake, firing and disposition | Mass | kg | Preserve separate net dry receipt, net dry loaded, cooled accepted, cooled rejected, returned and closing stock masses with a common piece or segregated lot identity. Record the measurement state and tare at each event. |
| `trace_piece_count` | Custody and acceptance records | Number of items | item | Keep an independent count for receipt, loading, first handback, breakage and remaining pieces. Carry fragment parent identifiers and collect masses where pieces break. Piece counts and any billed weight stay separate from directly measured accepted kilograms. |
| `kiln_meter_basis` | Site electricity | Energy | kWh | Retain measured meter boundaries and original kWh. Where the chosen native energy unit requires MJ, use 1 kWh = 3.6 MJ. Apply the conversion after reconciling nonoverlapping intervals. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | At the workshop intake, the other owner delivers traceable, fully dry, previously formed, unglazed, unfired ornaments of one documented commercial stoneware clay body under a separately priced conversion order. |
| starting_condition_role | Customer-owned physical input crossing the service gate under custody as the beginning inventory for the conversion service. |
| product_classification_scope | One externally paid first electric firing service through accepted bisque handback. The raw formed greenware and fired ornament have separately recorded physical identities. |
| recursive_input_rule | Supply the formed dry greenware from the owner's upstream materials and forming inventory or another compatible physical dataset. Keep the incoming greenware outside this firing service's own reference loop. |
| upstream_dataset_requirement | In the workshop-only service keep the consigned material as physical custody. In a linked product study attach raw material, forming and drying supply burdens once to the actual attributable greenware requirement, accounting for unused returns, stock changes and consumed rejects. |
| disclosure | Declare period, site and service gate, dry intake, identity and title, fee and handback records, linked upstream burden, shared utility boundaries, acceptance, conditional releases, destinations and any gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_and_fee` | Order eligibility | Match ownership before receipt and through work in progress and output, authorized workshop custody and a paid, separately identified first-bisque fee to the same order. Intake forms, published price lists and payment records document different facts. Obtain actual evidence of each required fact. | `unsd-cpc30-ceramic`; `georgies-bisque-intake`; `georgies-custom-firing`; `yuniku-stoneware-firing` |
| `boundary_workshop_gate` | Foreground and completion | Include eligible in-gate receipt and handling, attributable loaded-run setup, first firing, cooling and associated support, inspection, storage through handback, gate packing if supplied, failed attempts attributable to the order, cleanup and segregation. Count a result only at first documented accepted handback to the owner or authorized recipient. A ready-to-collect notice leaves the goods in custody. Unclaimed pieces remain stock or follow a verified authorized disposition, with no addition to accepted output. Identify external treatment with its own link. | `georgies-custom-firing`; `yuniku-stoneware-firing`; `jrc-ef-bisque` |
| `boundary_owner_link` | Physical custody and service output | Record greenware receipts, physical accepted bisque handback, returns and stocks separately. Use the service as the sole quantitative reference. Link ownership-study material supply and external treatment once. A physical custody transfer confers no coproduct credit or second production burden. | `unsd-cpc30-ceramic`; `jrc-ef-bisque` |
| `boundary_release_evidence` | Residues and direct releases | Separate material stored or returned as usable from discarded material, captured solids and each verified elementary substance and compartment. Screen direct firing releases even for an electric kiln. Disclose unknown direct releases and unexplained changes in mass with their uncertainty. | `jrc-ceramic-bref`; `jrc-ef-bisque` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bisque_order` | Single-site ornamental stoneware first firing | `required` | Separately paid eligible order, with dry receipt, linked electric run and actual first accepted workshop handback | Manufacturing service with parallel owner-custody accounting | Service for 1 kg net accepted cooled bisque ornaments |

Use separate exchanges for substantiated workshop supplies and releases. For instance, add a distinct electricity supply, consumable, packing material or treatment stream when actual records establish it. Keep inventory availability and verified absence distinct. Native linkage requires identification of the actual regional electricity supply, dated process and physically compatible exchanges. The site ledgers in section 8 are standalone evidence methods.

### Process: Single-site ornamental stoneware first firing (`bisque_order`)

#### Inputs

##### Product flows

###### Owner consignment received (`owner_greenware`)

At eligible intake record already formed, completely dry, unglazed greenware with owner, order, body designation and lot. Preserve gross receipts in the custody ledger and establish attributable greenware use separately for a linked product study.

- Selected flow: Dry unglazed stoneware ornament greenware
- Flow property / unit: Mass / kg
- Amount rule: Divide the documented net dry receipts for this cohort by the accepted cooled mass. Preserve opening, closing and returned dry stock separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-ceramic`; `embassy-ornament-firing`

###### Metered grid electricity (`grid_electricity`)

Use for documented grid-supplied electricity. Capture the meter boundary, supply region and voltage and distinguish separately metered on-site generation where applicable.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide reconciled attributable net grid electricity for kiln and qualifying in-gate support by the accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `viva-electric-bisque`; `jrc-ef-bisque`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed first electric bisque firing service (`bisque_service`)

Reference output at the first documented accepted handback. The quantity is represented by net cooled bisque mass, and the customer's physical property is reconciled separately.

- Selected flow: First electric bisque firing service for customer-owned stoneware ornaments
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-ceramic`; `yuniku-stoneware-firing`

###### Accepted bisque ware in the owner's custody record (`accepted_bisque_custody`)

Log this physical handback in the custody ledger with the acceptance event and captured release signature or equivalent authorization. Use the custody transfer when linking a physical product study.

- Selected flow: Cooled unglazed stoneware ornament bisque
- Flow property / unit: Mass / kg
- Amount rule: Reconcile measured net cooled handback mass with the service denominator. Preserve this as the physical custody quantity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-ceramic`; `yuniku-stoneware-firing`

###### Unfired work returned to the owner (`unfired_return`)

Use for unused dry greenware returned for retention or further use. Materials returned for discard are recorded with their actual waste route.

- Selected flow: Returned dry unglazed stoneware ornament greenware
- Flow property / unit: Mass / kg
- Amount rule: Divide measured net unfired return mass by accepted cooled mass and retain order and recipient details.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-ceramic`; `jrc-ef-bisque`

###### Rejected bisque returned for owner retention (`bisque_reject_return`)

Use for nonconforming fired pieces or fragments returned for documented retention by the owner. Assign the related burdens to the service and keep their mass outside the acceptance denominator.

- Selected flow: Returned nonconforming stoneware ornament bisque
- Flow property / unit: Mass / kg
- Amount rule: Divide measured net rejected bisque mass returned for retention by accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `georgies-custom-firing`; `jrc-ef-bisque`

##### Waste flows

###### Discarded unfired stock (`unfired_clay_waste`)

Use for a segregated dry unfired ornament stream actually discarded, including authorised owner-directed transfer for treatment. Record the recipient and route.

- Selected flow: Discarded dry stoneware ornament greenware
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured net dry mass disposed of or sent to treatment by accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ef-bisque`

###### Discarded fired rejects (`bisque_waste`)

Use for the separately identified fired reject stream that leaves for treatment, recycling or disposal. Record the position in the custody ledger and use the actual transfer route. For a combined waste shipment preserve separate measured amounts in the ledger and count the shipment once.

- Selected flow: Discarded stoneware ornament bisque
- Flow property / unit: Mass / kg
- Amount rule: Divide documented net discarded cooled bisque mass by accepted cooled mass. Report stored material pending receipt as stock until the actual transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `georgies-custom-firing`; `jrc-ef-bisque`

##### Elementary flows

###### Verified mineral carbon dioxide to air (`mineral_co2_air`)

Conditional on substantiated carbonate-derived release from the declared clay body. Use measured emissions or compatible material-specific evidence for the identified event and receiving compartment. Preserve separate evidence for other substances, carbon origins or compartments. An unassigned mass difference alone supplies no substance quantity.

- Selected flow: Carbon dioxide, mineral origin, to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the substantiated attributable net mineral carbon dioxide released to air by accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref`

###### Clay-body hydrogen fluoride to air (`body_hydrogen_fluoride_air`)

Use this HF-specific row only for a material atmospheric release supported by the declared body and the actual electric firing and identified outlet. Aggregate fluoride or fluorine in the clay alone does not establish HF mass.

- Selected flow: Clay-body hydrogen fluoride to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable atmospheric mass by the matched net accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref`; `monfort-electric-firing-fluorine-2008`

###### Clay-body sulfur dioxide to air (`body_sulfur_dioxide_air`)

Include material SO₂ where the sulfur-bearing body, firing evidence and identified species at the actual outlet support it. Preserve aggregate SOₓ reporting as evidence if the SO₂ share is unresolved.

- Selected flow: Clay-body sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable atmospheric mass by the matched net accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref`

###### Clay-body carbon monoxide to air (`body_carbon_monoxide_air`)

Include material CO where the body chemistry or organic constituents actually produce an independently supported outlet load during the electric bisque cycle.

- Selected flow: Clay-body carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable atmospheric mass by the matched net accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref`

###### Clay-body hydrogen chloride to air (`body_hydrogen_chloride_air`)

Include material HCl only when the actual chloride-bearing body, firing and outlet evidence support a species-specific atmospheric release.

- Selected flow: Clay-body hydrogen chloride to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable atmospheric mass by the matched net accepted cooled mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_loads` | Dedicated energy and support | Use nonoverlapping measured intervals for attributable kiln and support and distinguish kiln, active ventilation and other in-scope support meter boundaries. Assign job-specific setup, restart, cleanup, attributable idle intervals and failed loads directly when isolated. Reconcile other workshop activity and leave general standby or an unassigned remainder explicitly outside the service or unresolved according to evidence. | `viva-electric-bisque`; `jrc-ef-bisque` |
| `allocate_shared_kiln` | Compatible mixed-customer electric bisque loads | Assign every loaded job to a compatible measured run with a single documented load and energy-accounting interval. Use the job's net dry loaded mass relative to all jobs, including provider and failed pieces, only where body behavior, article geometry and loading are sufficiently comparable for mass to explain load share. For different geometry use a measured occupied load-space or another physical driver only if its relationship to the measured load is demonstrated. If no defensible share exists, separate the runs or report allocation as unresolved. Reconcile assigned shares to the measured shared load including attributable setup, cooling support and empty capacity. Keep fee units, nominal capacity and unfired returns outside the physical loaded-job shares. | `viva-electric-bisque`; `jrc-ef-bisque` |
| `allocate_failed_attempts` | Replacements, damage and stock | Tie failed work, controlled restarts before acceptance and any eligible new dry replacement piece to their responsible order and record the actual event. Keep their relevant energy, material loss and treatment burden even if they earn no accepted mass. Count a unique article once, at accepted first handback. A physically re-fired article falls outside this scope. Keep fully unsuccessful orders visible and allocate no fictitious service quantity to them. | `georgies-custom-firing`; `jrc-ef-bisque` |
| `allocate_residual_fates` | Ownership and treatment | Keep each documented material outcome in one fate, including retained stock, usable owner return, rejects handed back for retention and rejects sent to actual treatment. Separate an owner return for use from an owner-directed treatment transfer. Keep physically retained material until destination is documented. Use no automatic avoided-production credit. An intentionally produced second useful output requires separate review of multifunctionality. | `unsd-cpc30-ceramic`; `jrc-ef-bisque`; `jrc-ceramic-bref` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_handoff` | `bisque_order` | Eligibility, paid service and net acceptance denominator | Contract, fee receipt, intake, inspection and handback | Order and cohort IDs, customer title through output, fee and payment ID, body and lot, dry condition and geometry, piece IDs or count, accepted appearance and integrity, net cooled acceptance mass and tare, first release date and recipient | Join the actual order, continuous-title evidence, fee receipt, checked net scale records, signed or equivalently authenticated inspection and authorized receipt | kg, item | Each intake, inspection and actual handback | One matched order from first receipt through first accepted releases and cohort closeout | Same workshop, declared body and ornament configuration | Sum unique net accepted cooled handbacks and record counts separately | Order and payment receipts, traceable scale checks, authenticated release and recipient |
| `cp_clay_ledger` | `bisque_order` | Dry and fired custody, stock and fates | Scale records, kiln manifest, disposition ledger and receiver receipts | Dry receipt and loaded masses, piece IDs, cooled accepted and rejected masses, return, transfer and retained masses by state, tare, observed damage, incomplete or unexplained changes, destination and receipt ID | Reconcile checked scale tickets and piece or segregated lot IDs at each event. Tie fragments to parent pieces and preserve actual measured physical states, stock changes and exclusive fates | kg, item | Each receipt, load, unload, return and treatment transfer and at closeout | Same order cohort and separately identified later movements of retained stock | In-gate owner work and traceable external destinations | Keep sums by state, event and fate before normalization, including opening and closing stock | Dated scale checks, lot and piece trace, recipient evidence and reconciliation |
| `cp_kiln_energy` | `bisque_order` | Electricity and shared load attribution | Interval meter records, appliance boundary and batch logs | Meter and site IDs, start and end readings, equipment and interval, supply region and voltage, run and order IDs, all job masses and occupied load space if used, support circuits, setup and failed or empty intervals, meter overlap | Match event intervals to checked watt-hour readings and the parent/submeter map. Collect a complete physical load roster and evidence linking the chosen driver to the shared measured burden | kWh, kg, m3 where occupied volume is used | Each kiln run and applicable support interval | Entire matched cohort with related electricity intervals | One kiln and attributable workshop support boundaries for each recorded run | Sum dedicated and nonoverlapping shared shares with meter-total reconciliation | Meter checks, complete event and user roster, causal share evidence and allocation sensitivity |
| `cp_release_and_support` | `bisque_order` | Conditional site exchanges, treatment and direct releases | Issue, stock, disposal, sampling and analytical records | Item identity, mass or native unit, actual consumption, captured and direct release quantities by substance, origin and compartment, body grade and lot chemistry, loaded mass and kiln position, firing curve and atmosphere, sampling and vent coverage, control and final outlet, species concentration and matched exhaust volume and bases, downstream receiver, uncertainty and detection limits | Match body lot, measured or demonstrably comparable run, and discharge interval to species and control. Distinguish retention in the body, captured waste, direct air releases and upstream power emissions | kg or recorded compatible unit | Each material issue and disposition, and representative verified measurements for relevant releases | The same cohort or a demonstrably comparable documented sampling interval | Attributable in-gate activities and documented outgoing route | Keep actual atomic exchanges and evidence gaps distinct and aggregate by compatible identity and route | Issue and receiver records, sampling and composition evidence, source representativeness and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_mass` | `bisque_service`; `accepted_bisque_custody` | Sum measured net cooled mass of unique pieces meeting the documented order criteria and handed back for the first time. Keep count as a separate field. A positive sum is required for normalization. | `cp_order_handoff`; `cp_clay_ledger` | Accepted cooled net kg and separately traced accepted piece count | `georgies-bisque-intake`; `yuniku-stoneware-firing` |
| `calc_meter_share` | `grid_electricity` | Sum dedicated measured loads and the attributable share of each reconciled shared load. Multiply each shared measured load by the verified physical driver for the job divided by the same driver summed over all users. Verify the total shared assignment against the same interval and retain failed batches and separately attributed support. | `cp_kiln_energy`; `cp_clay_ledger` | Reconciled attributable grid kWh | `viva-electric-bisque`; `jrc-ef-bisque` |
| `calc_clay_reconcile` | Physical clay custody and firing-state change | First reconcile dry receipts and opening stock to dry loaded mass, returns, disposal and closing dry stock. For fired material reconcile cooled mass with accepted handback, rejected returns, waste transfer and retained fired stock. Compare measured dry loaded mass with the cooled mass of the same loaded pieces, with captured solids separately identified. Quantify the remaining difference and measurement uncertainty. Use verified composition and release evidence for any assignment to emissions. | `cp_clay_ledger`; `cp_release_and_support` | Dry and fired ledgers, measured firing-state difference, recorded destinations and any unresolved residual | `jrc-ceramic-bref`; `jrc-ef-bisque` |
| `calc_kiln_body_release` | Clay-body releases during actual electric bisque | Use a representative species mass from the final air outlet, or multiply concentration by net discharged volume for the same outlet and interval on matching reference conditions and convert to kg. Use a comparable event factor times measured dry loaded mass or its documented activity only where body composition, loading, firing curve, kiln atmosphere and outlet control match. Deduct evidenced retention or capture only from a gross estimate on a matching species and interval basis, and avoid a second deduction from monitored net mass. Reconcile shared runs using a supported species-specific physical driver and retain unresolved shares. Convert the confirmed HF fraction of a fluorine mass using the molecular mass ratio only when chemical evidence establishes its HF form and fraction. Keep other evidenced material releases by actual species and air outlet. Retain unresolved aggregate fluoride, total VOC and below-detection results as evidence. Trace dehydroxylation water, other moisture, mineral CO₂, organic carbon release and solid residues separately. No species quantity follows from the unexplained firing mass difference. | `cp_release_and_support`; `cp_clay_ledger`; `cp_kiln_energy` | Attributable verified atmospheric species masses for the cohort | `jrc-ceramic-bref`; `monfort-electric-firing-fluorine-2008` |
| `calc_reference_intensity` | Attributable inventory of the same cohort | Divide each attributable exchange total by the matched positive net accepted cooled kg. Carry the original numerator unit, any verified conversion, the accepted mass and covered period with the result. | `cp_order_handoff`; `cp_clay_ledger`; `cp_kiln_energy`; `cp_release_and_support`; `calc_kiln_body_release` | Separately normalized exchanges per 1 kg reference flow | `unsd-cpc30-ceramic`; `jrc-ef-bisque` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity_and_release` | Order and each counted piece | Same owner and single declared clay body, eligible first electric run, actual separate fee and authentic first accepted handback through a joined audit trail. | Contract, payment receipt, dry intake log, batch record, checked net scale readings and authorized handback |
| `dq_matched_energy` | All energy and any shared denominator | Require meter coverage, common calendar and site boundaries, correct parent/submeter nesting, complete physical load denominator and reasoned sensitivity to driver choice when shared. | Meter and calibration logs, supported load roster, result reconciliation and sensitivity evidence |
| `dq_clay_destinations` | Physical custody, rejects and releases | Reconcile piece identity and mutually exclusive material fates within documented uncertainty. Determine every material outgoing route or mark it unresolved. Screen direct substances and distinguish evidence-supported absence, a measured quantity and missing coverage. | Traceable scale and tare records, owner and receiver records, sampled identity and destination evidence |
| `dq_transfer_limits` | Downstream reuse | Preserve source dates and representativeness for site, electric supply, load geometry and clay body. Verified workshops establish applicability context and do not supply a transferable energy, yield, reject or emission range. | Site inventory and allocation disclosures, rated coverage and unresolved flow identity list |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_service` | Job admission | Require dry shaped unglazed ornaments of one declared commercial stoneware body, continuous external title, proof of separately paid workshop service, first electric firing and an accepted actual handback. Exclude any job missing one of these required facts from quantified applicable coverage. | `unsd-cpc30-ceramic`; `georgies-bisque-intake`; `viva-electric-bisque`; `yuniku-stoneware-firing`; `embassy-ornament-firing` |
| `validate_mass_and_cohort` | Reference and raw observation | Check the positive net cooled accepted mass against unique piece identities, taring and handback evidence. Check that load and stock identities and original mass states are preserved. The kg service basis and separate count must agree with the underlying records. | `georgies-bisque-intake`; `jrc-ef-bisque` |
| `validate_meter_and_allocation` | Reported energy and other shared burdens | Check meter boundary, site and matching intervals, physical driver and complete shared denominator. Reconcile all assigned and unassigned quantities to the measured totals. Unresolved significant shared use prevents complete qualification. | `viva-electric-bisque`; `jrc-ef-bisque` |
| `validate_disposition_and_release` | Material and elementary flows | Check closing stocks, segregated transfers, actual recipients and treatment routes. Check that uncovered sources and any unassigned mass difference remain explicit. Substantiated releases require compatible material evidence, atomic identity and receiving compartment. | `jrc-ceramic-bref`; `jrc-ef-bisque` |
| `validate_output_link` | Native dataset or owner's study | Verify the reference and conditional atomic exchange identities before native use. Keep customer goods and the service distinct, with the upstream and off-site treatment links counted once. Disclose skipped or inconclusive checks and hold unresolved required checks for review. | `unsd-cpc30-ceramic`; `jrc-ef-bisque` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` for the verified gate-to-gate conversion service after applicable data review and native compatibility checks |
| downstream_use | Link this service to an owner study of the same bisque ornament family and state with actual attributable upstream supply and treatment counted once. |
| allowed_use | Same declared commercial stoneware body, comparable ornament configuration, electric first-firing route, matched cohort, actual handback and supported allocation and residual accounting. |
| excluded_use | Full ceramic product footprint, equipment rental or tuition, other clay or manufacturing routes, technical or construction ceramics, later firing or coating, and performance or safety claims. |
| required_metadata | Workshop, time, order and fee, title and custody evidence, stoneware body and lot, dry state, article and batch IDs, acceptance, net mass and count, first handback evidence, utilities and destination links. |
| required_quality_disclosure | Scale and meter coverage, allocation choice and sensitivity, custody reconciliation, residual destinations, direct-release screening, unresolved or omitted flows and native binding. No transferable quantitative ranges are supplied. |
| update_trigger | Change in intake state, body or geometry, title or fee, site or electric route, meter or shared load, acceptance or handback, residual fate or exchange compatibility. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-ceramic | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473 and 479 | Division 88 and 88534, including ownership, outsourced manufacturing and fee boundary. |
| unsd-isic4-ornamental | official_guidance | [UNSD, ISIC Rev. 4, class 2393](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2393) | Ornamental ceramic manufacture and distinct excluded activities. |
| unsd-cpc30-ornamental | official_guidance | [UNSD, CPC 3.0, goods subclass 37222](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/37222) | The non-structural ornamental ceramic goods family used as physical product context. |
| georgies-bisque-intake | extension_guidance | [Georgies, Firing Intake Form](https://www.georgies.com/pdfs/Firing-InTakeForm.pdf) | External customer intake, identifying information, greenware-to-bisque entry, clay body and piece count. |
| georgies-custom-firing | extension_guidance | [Georgies, Custom Firing in Portland](https://www.georgies.com/pdfs/Custom-Firing-Pdx.pdf) | Firing charges, distinct bisque and glaze stages, pickup and possible failed work. |
| viva-electric-bisque | extension_guidance | [Viva Clayworks, Custom Firing](https://www.vivaclayworks.com/workshops-firing-info/) | Electric bisque, identified outside work and space-based pricing as commercial evidence. |
| yuniku-stoneware-firing | extension_guidance | [Atelier Yuniku, Firing Service](https://www.atelier-yuniku.ch/en/firing-service) | Outside stoneware, payable first bisque and the drop-off and collection workflow. Alternative intake states and stages on that page fall outside this scope. |
| embassy-ornament-firing | extension_guidance | [Pottery Embassy, Firing Services](https://potteryembassy.com/firing-services) | Outside makers' completely dry greenware, declared clay and separately priced bisque for decorative pieces. |
| clayandnature-dry-electric | extension_guidance | [Clay&Nature, Kiln Firing Service](https://www.clayandnature.com/kiln-firing-service) | Independent electric first bisque for completely dry external work with a separate charge and distinct glaze service. |
| jrc-ceramic-bref | official_guidance | [European Commission JRC, Ceramic Manufacturing Industry BREF, 2007](https://mepr.gov.ua/wp-content/uploads/2023/05/cer_bref_eng.pdf#page=117), §§3.1.1.2.1–3.1.1.2.7, printed pp. 89–91 | Conditional HF, SO₂, CO, HCl and other body-release mechanisms. Workshop quantities require compatible species and outlet evidence. Industrial fuel factors do not apply to the electric kiln. |
| monfort-electric-firing-fluorine-2008 | literature | [Monfort et al., Evolution of fluorine emissions during the fast firing of ceramic tile, 2008](https://doi.org/10.1016/j.clay.2007.03.001), electric laboratory batch trials | Qualitative evidence of fluoride evolution in electrically heated bodies. Tile trial composition, species fractions, conditions and quantities do not substitute for workshop data. |
| jrc-ef-bisque | official_guidance | [European Commission JRC, Understanding Product Environmental Footprint and Organisation Environmental Footprint Methods, 2022](https://publications.jrc.ec.europa.eu/repository/handle/JRC129907) | Exchange-specific attribution, preference for subdivision, physical allocation and data quality. |
