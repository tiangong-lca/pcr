---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.luggage-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop manufacture of a hobo tote handbag from a customer-owned retired leather jacket

## 1. Scope and Applicability

This PCR covers the first paid manufacture, in a fixed workshop, of one new complete hobo-style tote handbag for ordinary personal carrying. The customer supplies a traceable retired finished-leather jacket that they already own and retains title to the jacket and resulting bag throughout the job. The jacket provides the handbag's principal leather body. A workshop may add documented lining, sewing thread and closure hardware that become part of the customer's bag under the executed terms. A job qualifies when the owner or an authorized recipient actually receives and accepts the same finished bag. The commissioning terms and the settled manufacturing charge must be traceable to that job.

CPC Version 3.0 subclass 88232 refers to the Division 88 note on manufacturing on physical inputs owned by others. ISIC Rev. 4 class 1512 expressly includes handbag manufacture, and CPC Version 3.0 subclass 29220 identifies the physical handbag goods context. Those sources support a narrower service relation for the separately paid, owner-jacket route [unsd-cpc30, unsd-isic4-1512, unsd-cpc30-29220].

Remade USA offers tracked intake of the owner's jacket, paid manufacture and tracked dispatch of the finished bag. Its customer case describes a previously owned suede jacket mailed in for conversion into a hobo tote, then received back and accepted. Its hobo offer documents a representative single handle, zip closure and lining, while allowing agreed variations. The provider's terms include some outbound shipping in its posted prices. The public examples support route plausibility. A modeled job still needs its own executed title terms, a separately evidenced manufacturing fee and paid settlement, and actual first receipt and acceptance [remade-order, remade-stories, remade-hobo, remade-faq].

Exclude sales of bags made from provider-owned principal stock, repairs or alterations to apparel or existing bags, separate personalization of existing goods, raw hides or tanning, cloth-only bags, multiple finished articles from one order, and protective, tactical or specialist transport bags. Exclude fur, wildlife sourcing, atypical or protected-species materials, and jackets without documented lawful ordinary leather provenance. A customer's wearable jacket enters as a retired article for transformation. Record its actual condition and ownership at intake.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.luggage-manufacturing-services |
| classification_refs | CPC 3.0 88232, narrower |
| covered_products | Separately paid fixed-workshop manufacture of one new complete ordinary hobo tote handbag from a documented retired finished-leather jacket owned by the customer |
| excluded_products | Provider-stock goods, apparel and bag repairs or alterations, existing-bag personalization, raw hide or tanning, cloth-only bags, multiple-output jobs, specialist bags, fur, wildlife sourcing and undocumented material |
| representative_product | An accepted manufacture job delivering one hobo-style handbag with a jacket-leather body and the agreed handle, lining and closure configuration |
| production_route | Receipt and condition recording, component separation and selection, cutting and assembly, in-scope rework, workshop inspection and release, with first documented accepted handback |
| market_state | Completed, separately paid manufacturing service on customer property, with the finished physical handbag held in continuous customer title |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Manufacture a new complete hobo-style tote handbag for everyday personal carrying from the customer's already owned retired finished-leather jacket. |
| How much | One completed service job represented by one distinct handbag at its first documented receipt and acceptance by the owner or an authorized recipient. |
| How well | Verify the agreed bag dimensions or size class, principal jacket-leather body, intact seams, secure carrying handle, lining where specified and closure operation where specified. Retain inspection and customer acceptance against the agreed configuration. |
| How long or cycle | One job from eligible workshop intake to workshop release, with the count confirmed at first accepted handback. Include rework attributable to achieving that first acceptance within the qualifying workshop chain. |
| reference_flow_link | `reference_product` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Paid workshop manufacture of a hobo tote handbag from a customer-owned retired leather jacket |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop and period, separately evidenced paid manufacture, customer title and lawful jacket provenance, linked order and jacket and bag keys, received leather construction and condition, agreed size and handle and lining and closure configuration, inspection and first actual receipt and acceptance, included rework and verified residual fates or pending stock, utility scope and allocation basis |

Declare the qualifiers in dataset metadata, process notes, reference-flow comments or linked records. Retain the workshop and handback evidence under controlled identifiers. Record the finished handbag as a distinct physical custody transfer on its own net-mass basis. The service count is the sole quantitative reference.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_job_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each eligible paid job once at first actual accepted handback of its one completed handbag. Inspection, dispatch, duplicate receipts and attempts awaiting acceptance do not earn a count. |
| component_mass_basis | owner transfers, installed components and residuals | Mass | kg | Record actual net mass with tare, scale resolution and condition at intake, separation, assembly, packing and residual events as applicable. Keep jacket leather separate from lining, closures, other fittings and packaging, and use comparable measured conditions for like-material balances. |
| acceptance_dimensions | agreed and observed size | Length | mm | Record the agreed and actual dimensions using the same landmarks and units. Include handle drop when specified and retain the actual tolerances, assessment and acceptance disposition. |
| electrical_energy_basis | purchased electricity | Energy | kWh | Record original meter units and nonoverlapping job or shared-use windows. Convert metered kWh to MJ only when required, using 3.6 MJ/kWh once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One traceable retired ordinary jacket made of already finished leather, with established customer title and lawful provenance, measured net intake and observed leather and nonleather composition and condition. |
| starting_condition_role | Customer-owned principal physical input to a commissioned workshop service. Intake transfers custody to the provider while title remains with the customer. |
| product_classification_scope | Narrower subset of CPC 3.0 88232 defined by owner-jacket input, separate charge, complete everyday hobo tote construction and first accepted handback. |
| recursive_input_rule | Record the jacket at intake as one custody transfer. Use component records for the material balance within the process. Track the returned physical bag separately and use the service only for the conversion activity wherever linked downstream. |
| upstream_dataset_requirement | Use compatible upstream datasets for actual provider-purchased supplies and utilities. If the wider study needs original jacket production, prior use, transport to or from the workshop, or residual treatment, link independently supported datasets once at those interfaces. |
| disclosure | Declare fee and title evidence, condition and origin of the leather, site and metering perimeter, intake and release dates, actual receipt and acceptance, added components and packing, exclusions and treatment or pending residual stocks. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| charge_title_provenance_gate | customer commission | Join executed commissioning terms, separate manufacture charge and paid settlement, evidence of lawful ordinary finished-leather provenance and uninterrupted customer title to principal leather and new handbag. A composite price requires contemporaneous evidence of its manufacturing charge. Exclude jobs with missing or contradictory eligibility records. | unsd-cpc30, remade-order, remade-faq |
| workshop_perimeter | foreground manufacture | Include intake and condition checks, separation of jacket components, fabrication and assembly, attributable pre-acceptance workshop rework, inspection, associated site cleanup and packing performed for the gate transfer. Start at fixed-workshop intake and end at workshop release of the accepted configuration. If it returns for correction before acceptance, include the associated workshop activities through the qualifying release in the same job. | remade-order, remade-stories, remade-hobo |
| accepted_handback | gate-to-receipt linkage | Record the workshop release and the actual handback separately. For pickup require signed or digitally authenticated receipt and acceptance. For shipment match the workshop release, tracking and delivered evidence with dated acceptance by the owner or authorized recipient. Keep external movement outside the workshop inventory, even if included in the fee. | remade-order, remade-stories, remade-faq |
| residual_interfaces | material custody and fate | Record the amount and status of each segregated material, the workshop custody cutoff, recipient and documented fate or stock. Follow the material to the waste or reuse interface and disclose known downstream treatment separately. Require evidence for any direct environmental release. | remade-stories, ghgp-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| handbag_manufacture | Fixed-workshop manufacture from a customer-owned leather jacket | required | Verified paid order with retained title, a traceable jacket, one new completed handbag and first accepted handback | foreground manufacturing service | reference_product |

The cards model the process at its workshop boundary. Keep separated body leather, original lining, each closure or fitting and in-process stock in the job ledger. Internal moves and repeated passes remain traceable there without becoming additional workshop inputs. Add any other evidenced material, utility, packaging, waste or direct emission as a distinct atomic exchange. Retain evidence of absence where a stream is inapplicable and carry unresolved quantities explicitly. Section 8 sets out standalone record requirements and governs the calculation of each amount per accepted service item.

### Process: Fixed-workshop manufacture from a customer-owned leather jacket (`handbag_manufacture`)

#### Inputs

##### Product flows

###### Customer-owned retired finished-leather jacket (`owner_leather_jacket`)

The jacket crosses into temporary workshop custody as the principal owner-supplied input.

- Selected flow: Customer-owned retired finished-leather jacket
- Flow property / unit: Mass / kg
- Amount rule: Measure net jacket mass before separation, excluding inbound packing. Keep its owner key and separately weighed leather, lining and hardware in the intake and component ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-order`, `remade-stories`

###### Purchased grid electricity (`grid_electricity`)

This exchange covers attributable purchased electricity used by the eligible workshop activity.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use directly metered or physically attributed kWh for the scoped workshop interval, including eligible rework. Reconcile shared lighting and any parent and child meters.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `ghgp-product-standard`

###### Polyester twill lining (`polyester_twill_lining`)

Provider-supplied lining is a separate material addition to the jacket-derived bag body.

- Selected flow: Polyester twill lining
- Flow property / unit: Mass / kg
- Amount rule: When this material is verified and issued from provider stock, record measured net draw after unused returns. Keep installed mass and rejects separate. Jacket lining reused within this job stays in the jacket ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-hobo`

###### Brass-tooth zipper (`brass_tooth_zipper`)

The verified zipper models one purchased closure assembly, including its supporting tape as supplied.

- Selected flow: Brass-tooth zipper
- Flow property / unit: Mass / kg
- Amount rule: When a verified brass-tooth zipper is issued from provider stock, record net draw by measured mass or observed piece count times verified mass of that specific zipper. Keep reused jacket closures in the jacket ledger and track the installed closure and rejects independently.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-hobo`

###### Polyester sewing thread (`polyester_sewing_thread`)

Thread joins the components and may also be consumed in eligible rework.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: If polyester thread is verified, measure consumed mass from job-specific issue and return or reconciled spool measurements, including attributable rework.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `ghgp-product-standard`

###### Corrugated paperboard box for workshop release (`corrugated_shipping_box`)

The box protects the bag during release and physical transfer.

- Selected flow: Corrugated paperboard box for workshop release
- Flow property / unit: Mass / kg
- Amount rule: If this packaging is used at the workshop gate, record its actual net material mass and keep it out of the finished bag's mass. Record other evidenced packing inputs separately.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-order`, `remade-faq`

###### Separately supplied preformed carrying handle (`provider_preformed_carrying_handle`)

Use only where the workshop issues a separately supplied completed carrying handle identified by actual model, construction and furnished parts. Use a count on the exact unit basis. Do not assume leather or other composition. Keep a built-in-jacket handle or an internally fabricated handle outside this purchased-component line.

- Selected flow: Separately supplied preformed carrying handle
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed net units of verified preformed handle consumed divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_handle_provenance`
- Sources: `remade-hobo`

###### Provider finished leather stock for a fabricated handle (`provider_finished_leather_handle_stock`)

Use only verified actual finished leather from independently supplied or documented provider inventory allocated to the fabricated handle. Match supplier identity, leather grade and origin to its traceable stock. For reclaimed stock use its actual documented supply and coverage. Keep jacket leather and purchased preformed handles as separate records, and record actual other materials individually rather than assuming a leather handle.

- Selected flow: Provider finished leather stock for a fabricated handle
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issued provider finished leather kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_handle_provenance`
- Sources: `remade-hobo`; `tandy-leather-stock`

#### Outputs

##### Product flows

###### Paid workshop manufacture of a hobo tote handbag from a customer-owned retired leather jacket (`reference_product`)

Count one qualifying job only at the actual first accepted handback of the one complete physical handbag.

- Selected flow: Paid workshop manufacture of a hobo tote handbag from a customer-owned retired leather jacket
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc30`, `remade-stories`

###### Completed customer-owned leather hobo tote handbag (`finished_handbag_transfer`)

This transfer records return of the physical bag and remains in the customer's title.

- Selected flow: Completed customer-owned leather hobo tote handbag
- Flow property / unit: Mass / kg
- Amount rule: Weigh the complete accepted bag net of shipping materials. Record its customer custody transfer, with jacket-leather content separately reconciled in the component ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc30-29220`, `remade-stories`

###### Customer-returned finished-leather offcut for reuse (`returned_leather_offcut`)

A retained offcut is an identifiable residual returned separately from the completed bag.

- Selected flow: Customer-returned finished-leather offcut for reuse
- Flow property / unit: Mass / kg
- Amount rule: Weigh identifiable usable jacket-leather offcuts separately when actually returned to the owner for documented retention or reuse. Track pending stocks in the ledger until transfer.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-stories`, `ghgp-product-standard`

##### Waste flows

###### Discarded finished-leather jacket trim (`waste_jacket_leather_trim`)

This waste stream is separated from the jacket lining and hardware.

- Selected flow: Discarded finished-leather jacket trim
- Flow property / unit: Mass / kg
- Amount rule: Weigh segregated jacket leather designated as waste and match the waste transfer to its destination. Distinguish usable returns and held residue.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `ghgp-product-standard`

###### Discarded polyester lining fabric (`waste_polyester_lining`)

Only the independently identified polyester textile waste belongs in this exchange.

- Selected flow: Discarded polyester lining fabric
- Flow property / unit: Mass / kg
- Amount rule: If separately discarded lining is confirmed as polyester, weigh it by job and identify its owner-jacket or provider-stock origin in the component ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `remade-hobo`, `ghgp-product-standard`

###### Discarded steel jacket snap fastener (`waste_steel_jacket_snap`)

This flow represents a single verified metal hardware category.

- Selected flow: Discarded steel jacket snap fastener
- Flow property / unit: Mass / kg
- Amount rule: When a removed original snap is verified as steel and handed off as segregated waste, measure its net mass and record that waste transfer.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `ghgp-product-standard`

###### Discarded inseparable leather tote assembly (`waste_rejected_tote_assembly`)

This conditional row covers the failure of a joined bag assembly that leaves the workshop as one waste article.

- Selected flow: Discarded inseparable leather tote assembly
- Flow property / unit: Mass / kg
- Amount rule: When a failed assembly leaves the workshop as a single inseparable waste article, weigh the actual article and obtain its custody record. Record any evidenced original-leather share inside the ledger once and track separated components on their own rows.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `ghgp-product-standard`

###### Discarded trim from provider-supplied handle leather (`waste_provider_handle_leather_trim`)

Use only for separately measured trim or rejected leather pieces from verified provider handle stock with a documented waste receiver. Retain recoverable, unused or stored stock separately. Keep original jacket trim and inseparable whole rejected assemblies disjoint.

- Selected flow: Discarded trim from provider-supplied handle leather
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of separately transferred provider handle trim divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_handle_provenance`
- Sources: `tandy-leather-stock`; `remade-hobo`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| owner_material_and_residue | bag, jacket and residuals | Treat the jacket and accepted new bag as customer-owned physical transfers. The service carries attributable workshop operations and any evidenced inputs consumed. Returned owner material is accounted for by custody and mass. Count no additional service item or credit for a return, later material recovery, assumed displacement, avoided bag production or a presumed recycled benefit. | unsd-cpc30, remade-stories, ghgp-product-standard |
| exclusive_and_shared_energy | job resources and common loads | Prefer direct exclusive submeters and segregated activity records. For a shared measured pool use a verified physical driver, such as load-weighted active machine time, with all uses over the same window. Use unweighted equipment time only when comparable loads are established. For lighting or idle services justify a separate physical driver or disclose the unresolved portion. Reconcile apportioned and direct amounts to the measured boundary and exclude intermeter duplication. | ghgp-product-standard |
| job_attempts_and_other_outputs | job cohort, rework and nonqualifying orders | Attribute workshop attempts and corrections that lead to first acceptance to the same eligible job. Keep open, cancelled, finally rejected and otherwise excluded jobs visible in the site ledger and shared-use denominator where they draw from a pool. Keep separately identifiable activity for those jobs out of the qualifying job numerator. Exclude orders producing multiple finished articles and do not use fees, bag mass or number of passes to split undifferentiated power. | unsd-cpc30, remade-stories, ghgp-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_eligible_order | handbag_manufacture | job eligibility, manufacture charge and title | executed order, payment and signed or authenticated custody and acceptance records | order, jacket and bag keys, owner or authorized recipient key, lawful provenance record, title terms, manufacture charge and settlement, dates of intake, release, actual receipt and acceptance, tracking reference when used | Join the executed scope and settlement with jacket intake, verified same-owner title and first actual receipt and acceptance. For mailed output join the workshop release, delivery evidence and dated acceptance. Retain access-controlled links while publishing de-identified keys. | item, date and recorded currency | at intake and each custody and acceptance event | one job from executed scope to first accepted handback | one identified workshop and the matching external handback evidence | Count one distinct eligible order and bag key at first acceptance. Flag missing title, receipt or acceptance separately from open, cancelled and finally rejected jobs. | executed terms, dated paid settlement, traceable intake, delivery and actual acceptance records |
| cp_intake_components | handbag_manufacture | owner jacket, leather and segregated original components | intake inspection, scale ticket and component ledger | jacket labels and asserted type with validation basis, measured gross and tare, scale ID and resolution, received finish and moisture or visible wetness and condition, damage and unusable areas, separated leather, original lining and per-component hardware, preassembly leather and installed retained weights including jacket-origin handle child pieces by ID, opening and closing stock | Weigh the jacket net at intake and identify ordinary finished leather and recorded condition. Weigh separated materials and staged parts on a documented sufficiently comparable condition basis, and match every record to the jacket and job. | kg and observed condition | at intake, separation and each relevant stock and fabrication event | job from intake until final qualifying workshop release, aligned with residual cutoff | receiving, cutting and assembly at the identified workshop | Preserve the observed whole-jacket weight and distinct component and leather balances. Count each piece at the relevant balance point only once and document any change of weighing basis. | provenance support, material label or characterization, scale checks, condition notes, custody and component IDs |
| cp_fabrication_acceptance | handbag_manufacture | inspection, rework and finished handbag transfer | specification, workshop inspection and release record | work date, bag key, specified and observed size and handle drop where applicable, principal jacket-derived leather, actual handle and fitment component IDs and origins by subpart, handle and seams, installed lining and closure assessment, net finished mass, rework trace, person approving release, handback version | Compare the released bag with agreed inspection criteria, weigh it without transport packaging, and link the inspected version and any rework to actual accepted handback. | mm, kg and item | at each attempt and final workshop release | all in-scope attempts through the release of the first accepted bag | workshop inspection and verification against the handing-over record | Use actual net final mass for the custody transfer. Use the reference job key once at first documented customer acceptance. | dated job specification, observed dimensions and scale ticket, checklist, rework and acceptance links |
| cp_consumables | handbag_manufacture | provider supplies and gate packing | material issue, return and packaging ledger | job key, lot and material identity, component model, separately supplied handle or handle materials and fittings by origin and actual item or mass basis, measured issue and unused return, verified piece mass if used, installed and rejected quantities, actual packing issued | Measure net draw by specified material, distinguish supplements from owner components and separate each gate-packaging material. Review presence and destination against the assembly and waste records. | kg and pieces where observed | each material issue, return and rework | attributed workshop operations through relevant gate packing | workshop and its consumables store | Record net draw by material and lot and close to actual embodiment, waste and remaining stock where applicable. | product specification and issue records, scale readings or supported piece mass, returns and residual records |
| cp_electricity | handbag_manufacture | directly measured and shared purchased electricity | meter and workshop activity log | meter and submeter IDs, start and end reads and units, time, equipment, active or idle state, order keys, rework, all pool users, physical driver and load basis, site meter topology and invoice coverage | Link meter windows to shop equipment activity. Subtract overlapping submeters before sharing residual electricity, use actual verified drivers and distinguish active and idle or continuous loads. | kWh and physical driver units | each active operation or matched metering window | all attributable work and aligned shared-use windows | identified workshop equipment and defined shared meter boundary | Sum exclusive direct and attributed shares per eligible order and reconcile other users and any unresolved remainder. | meter and activity records, device or operating evidence, all-user driver denominator and energy reconciliation |
| cp_residual_fate | handbag_manufacture | recovered components, segregated waste and stock | residual scale, stock and custody ledger | job and material keys, mass and condition, leather fraction if supported, separate source and fate, recipient or evidence of onsite stock, waste designation, recovery or treatment record, uncertainty | Segregate and weigh material by actual type and fate. Verify return, waste recipient, onsite stock or any separately verified release. Match transfers and stock at the workshop cutoff, including rejects and salvage. | kg | at generation, stock cutoff and actual transfer | matched job and cutoff, with later transfer or treatment evidence recorded by its own date | workshop and first documented residual receiver | Maintain disjoint quantities for reused material inside the job, separately returned or transferred residuals, waste and held stock. Prevent duplicate counting as stock and departure at one cutoff. | calibrated weighing, component sort records, owner receipt or waste ticket, stock evidence and known treatment if supported |
| cp_handle_provenance | handbag_manufacture | Installed handle origin and supply/fate evidence | Ordered specification, component and lot ledger, issued stock, before-assembly weights, fit and release | Order, jacket and tote IDs, handle and fitment IDs, origin per documented subpart, original jacket child piece or supplier and model, actual material grade and quantity, issue and unused return, mounted version and any failed attempts, cutoffs, scrap, stock and recipient | Trace the retained assembly and corrections to its original and supplied components. Identify each subpart before combining where feasible, and preserve independent count or mass basis and matching custody. | Item(s) for actual preformed assemblies, kg of separately issued leather and verified residuals | At intake/separation, stock issue, every fitting or rework event, and verified release and fate | Matched eligible tote and associated work through qualifying workshop release plus actual verified first accepted handback | Identified fixed workshop and separately documented receiver only | per reference flow | Check BOM, lineage, duplicate supply coverage, accepted version, comparable scale basis, receipt and practical measurement gaps. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted_jobs | reference_product | N equals the number of distinct qualifying order keys with one unique new hobo tote bag, settled manufacturing fee, continuous customer title, and documented first accepted handback. Each job contributes one item. Count the accepted bag once after any associated corrections. | cp_eligible_order, cp_fabrication_acceptance | N in item, with separately recorded exclusions and pending jobs | unsd-cpc30, remade-order, remade-stories |
| reconcile_owner_leather | intake, incorporated leather and residuals | Compare the net received jacket mass with the separately measured leather, lining, each removed hardware portion and any otherwise identified fraction at separation. For the original jacket leather alone, add incoming separated leather and any opening stock and subtract accepted installed jacket leather, including its documented allocation to the installed handle, each transferred reuse or waste stream and closing stock at the same cutoff. Account for jacket leather inside mixed rejects where the fraction is supported. Count parts reused within the same bag only in installed mass. State the signed differences, compare to documented combined weighing and condition uncertainty, and investigate any unaccounted fraction. | cp_intake_components, cp_fabrication_acceptance, cp_consumables, cp_residual_fate | whole-jacket and jacket-leather balance differences in kg, with comparable condition, residual fates and any unresolved estimates | remade-stories, ghgp-product-standard |
| reconcile_added_inputs | provider lining, closure, thread and packing where applicable, with handle subparts traced through reconcile_handle_origins | For each issued stock item subtract verified unused returns from issue. Use measured net quantities or verified same-model piece mass times observed consumed count for discrete pieces. Trace embodied, wasted and remaining stock separately. Compare measured finished bag mass to evidenced installed jacket and provider components, excluding gate packaging. | cp_intake_components, cp_fabrication_acceptance, cp_consumables, cp_residual_fate | net kg per input and finished-bag component reconciliation | remade-hobo, ghgp-product-standard |
| attribute_electricity | grid_electricity | Add exclusive direct kWh to each eligible order's share of the shared metered remainder. For each defensible pool multiply the remaining measured kWh by that order's verified driver value divided by the sum of corresponding driver values over all users in the same window. Reconcile idle, common and unidentified loads to the proper meter without overlap. Retain original kWh and convert once if reporting MJ. | cp_electricity, cp_eligible_order | attributable kWh, and disclosed unresolved or separately assigned pool quantities | ghgp-product-standard |
| reconcile_handle_origins | installed and rejected handle parts with actual stock or jacket origin | Match every actual structural handle subpart to a retained component and same work order. Assign measured jacket-derived handle leather to the original jacket balance once, without any additional stock exchange. Count separately supplied complete handles in Item(s) by actual consumed pieces, admitting only independently issued units and excluding spare or returned unused pieces. Attribute separately issued provider stock by actual measured net draw in the applicable native unit, and match leather trims to separately verified weight and waste receiver. Keep complete-assembly burden and its included subparts disjoint and track verified non-leather stock by its own native material. Reconcile used fragments, returned unused portions, rejected pieces, measured retained stock and terminal handoff once each. Link replaced and retained items to the rework/acceptance lineage and flag unknown composition or source. | cp_handle_provenance, cp_intake_components, cp_consumables, cp_fabrication_acceptance, cp_residual_fate | Raw provider supply count or measured mass, jacket-derived installed fraction and separately documented trim and other terminal fates before dividing by N | remade-hobo, remade-stories, tandy-leather-stock |
| normalize_eligible_inventory | all inventory rows | Use measured and attributed amounts for the one qualifying service job. For a comparable matched cohort with N greater than zero, divide the independently reconciled total for each exchange by N. Match sites, route, dates, job keys, attempts, metering windows and material cutoff to the eligible cohort. Preserve each exchange's numerator unit. | count_accepted_jobs, reconcile_owner_leather, reconcile_added_inputs, reconcile_handle_origins, attribute_electricity, cp_residual_fate | amount in its own exchange unit per reference flow, or a recorded gap | unsd-cpc30, ghgp-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job_and_acceptance | all eligible jobs | Match payment of the manufacturing charge, mutually acknowledged scope, retained title and lawful jacket provenance to physical intake and actual acceptance. Check the accepted configuration and recipient against the documented workshop release. | executed terms, settlement, origin evidence, intake and release keys, inspection and authenticated handback |
| dq_mass_condition | old jacket, distinct leather component, bag and fates | Preserve scale IDs, resolution, tare and condition by event. Use comparable net weights or an evidenced correction where conditions differ. Document any unmeasurable or unresolved component fraction and any balance difference beyond expected uncertainty. | calibrated or verified weights, condition records, preassembly and stock ledger, measured or evidenced fractions |
| dq_cohort_and_utility | full eligible inventory and common energy | Declare the observed work window, meter hierarchy, included jobs, condition and bag configuration strata, and drivers for the all-user window. Preserve measured and attributed amounts and report unmatched or unmetered energy explicitly. | signed or authenticated order, job strata, meter readings, equipment logs and shared denominator |
| dq_residual_outcome | residual fates and releases | Distinguish quantified return for retention or reuse, discharged waste, retained stock and separately verified environmental releases at the same cutoff. Mark unknown destinations and unsupported absence separately. | custody receipts, waste disposition records, segregation weights and evidence for any measurable release |
| dq_flow_identity | product, waste and utility bindings | Require direct read verification of each native flow and its compatible property and unit group before linking it. The native count property and unit group establish only the measurement support for the service basis. Unverified exchanges remain explicit. | flow and measurement support records and row-level unresolved status |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_and_custody | eligible job and reference | Verify the independently evidenced paid manufacture, ordinary lawful jacket provenance, continuous customer title, same job and bag identity, agreed body and assembly criteria and actual first receipt and acceptance. A mailing label, inspection pass or quote alone is insufficient. Exclude retail goods, processing without material title evidence and jobs with multiple finished outputs. | unsd-cpc30, unsd-isic4-1512, remade-order, remade-stories |
| validate_denominator_and_meter | accepted service items and inventory data | Rebuild the distinct eligible job count, check that each contributes one accepted item and reconcile all interval and job keys. Verify like denominators across all exchange totals, matched rework, complete shared-meter denominator and documented pool reconciliation. | remade-stories, ghgp-product-standard |
| validate_leather_and_hardware | component ledger, waste and transfers | Check gross, tare, observed net mass and component records at the same cutoff. Confirm that original leather, original lining, each fitting or closure, separately added inputs and gate packaging have distinct records. Investigate unexplained differences beyond documented uncertainty and preserve unresolved fate or fraction without assigning it to a default waste pathway. | remade-hobo, ghgp-product-standard |
| validate_reported_coverage | downstream dataset use | Disclose data coverage by scope, quantities, fate and native identity. Keep the service count and material transfers distinct. Withhold complete dataset or native exchange validation when required evidence or bindings are unresolved. Keep hypothetical avoidance and any comparable full-life-cycle claim outside this workshop dataset. | unsd-cpc30, unsd-cpc30-29220, ghgp-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Supply site-specific owner-jacket-to-handbag conversion activity to a wider study with separately linked jacket and finished-bag custody, attributable purchases, any external movement and waste treatment. |
| allowed_use | Workshop conversion reporting and qualified comparisons of equivalent single-bag jobs with compatible starting conditions, accepted size and features, handback gate, utility coverage and modelling perimeter. |
| excluded_use | Retail bag, apparel repair, generic leather or luggage production, material sourcing, multiple-output jobs, full handbag lifetime or avoided-production claims. |
| required_metadata | Workshop and period, paid manufacture, owner and lawful provenance evidence, jacket and bag keys, received condition, accepted configuration and date, component flows and packing, residual custody and treatment status, measured or allocated utilities and completed count. |
| required_quality_disclosure | Distinguish direct measurement, attributed measurement and missing fields. State meter coverage, component condition and uncertainty, unresolved flow binding and downstream treatment evidence. The public service records provide no transferable numerical yields, electricity intensity, loss rates, reusable share or other workshop factors. |
| update_trigger | Reassess when the fee or title model, material condition and source, bag type, workshop operation or gate, metering coverage, or residual fate changes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pages 473 and 476](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=476) | Division 88 title and manufacturing fee criteria and subclass 88232 service context. |
| unsd-isic4-1512 | official_guidance | [United Nations Statistics Division, ISIC Rev. 4 class 1512](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/1512) | Express inclusion of handbag manufacture in the activity classification. |
| unsd-cpc30-29220 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 subclass 29220](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/29220) | Physical handbag goods context distinct from the paid workshop service. |
| remade-order | literature | [Remade USA, Remade to Order](https://remadeusa.com/made-to-order-recycled-leather-bags/) | First-party commercial offer showing owner-provided jacket intake, order payment, bag manufacture and tracked dispatch. |
| remade-stories | literature | [Remade USA, Remade Stories, BJ W. hobo tote account](https://remadeusa.com/remade-stories/) | Customer account published by the manufacturer of an owner's retired suede jacket becoming a complete hobo tote, actual return and owner acceptance. Other examples distinguish piece return and multiple outputs. |
| remade-hobo | literature | [Remade USA, Hobo No.1 made-to-order specification](https://remadeusa.com/product/hobo1/) | Representative single handle, zip closure, lining, size information and customer-agreed variations. No default component quantities or performance limits. |
| remade-faq | literature | [Remade USA, FAQ and Store Policy](https://remadeusa.com/faq/) | Posted shipping and ordering terms, including combined shipping charges for some bags and route variants outside this PCR. |
| ghgp-product-standard | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, Chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General boundary, collection, data quality and allocation rationale. This PCR supplies the workshop-specific procedure and requires measured foreground inputs. |
| tandy-leather-stock | literature | [Tandy Leather, Finished Leather product specifications, Cuts and Materials](https://tandyleather.com/collections/finished-leather) | First-party example that finished stock is supplied in distinguishable forms and grades. It does not identify this route's actual handle material or origin. |
