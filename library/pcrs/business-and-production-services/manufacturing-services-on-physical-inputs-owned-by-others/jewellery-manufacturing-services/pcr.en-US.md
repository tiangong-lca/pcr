---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.jewellery-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of a plain yellow-gold wedding band from customer-owned gold

## 1. Scope and Applicability

Apply this PCR to a separately charged commission to manufacture one complete, newly made, plain solid yellow-gold wedding band without stones at one declared workshop. The customer already owns the identified physical gold before delivery and retains title to that gold and to the resulting band throughout the job. The workshop keeps the customer's feed, work in process and recovered metal physically segregated by job. An old article can qualify only if it loses its original article identity through complete conversion into traceable feed. Document any residue or unissued article separately. Finishing undertaken to complete the new band is part of the service.

Use the same order to demonstrate title, the work charge distinct from any goods sale, the route of the customer's own metal and their first acceptance at workshop handback. A design brief or a statement of recycled content alone is insufficient evidence of physical custody. Document actual compatible alloy grade and the agreed ring dimensions and surface finish. A simple inside inscription performed during this commission may be included if declared. Exclude seller-supplied metal incorporated into the band, purchases for stock, trade-ins or gold credit, substituted or pooled metal, standalone refining, prefinished blank finishing, setting or plating, and standalone resizing, repair or refinishing of an existing article.

The CPC explanatory notes use ownership of the principal physical inputs and of the resulting goods to identify manufacturing services. The corresponding physical article falls under CPC 3.0 subclass 38240 and the manufacturing activity is consistent with ISIC Rev.4 class 3211. The completed-band case studies document production from heirloom gold. The published own-gold offer for making a plain band documents a work price and separates optional stone setting. The workshop guidance illustrates separate customer batches and records for unused metal, including wider practices that can add supplier metal. Require job-specific evidence for every scope condition (`unsd-cpc-3-2025`, `unsd-isic-3211`, `diana-porter-heirloom-bands`, `diana-porter-grandfather-band`, `petra-customer-gold-band`, `stephen-einhorn-custody`, `victoria-jeweller-labour`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.jewellery-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88902, Jewellery manufacturing services, narrower scope |
| covered_products | Paid manufacture and first accepted workshop handback of one new plain solid yellow-gold wedding band without stones, using segregated, compatible physical gold already owned by that customer |
| excluded_products | Existing-article repair or alteration (87220), separately sold basic precious metal processing (88602), generic non-ferrous intermediate casting (89320), imitation jewellery (88903), goods supplied on own account (38240), design-only work, standalone finishing tasks, pooled metal, credit and substitution |
| representative_product | Completed service for one polished or otherwise order-specified plain yellow-gold wedding band with no stone, hollow construction, plating or inlay |
| production_route | Identified customer gold custody, acceptance as compatible feed, segregated fabrication and finishing, agreed inspection, accepted return and custody reconciliation |
| market_state | Completed fee-based manufacturing service at the first accepted workshop handback of the finished customer-owned band |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completion of the contracted manufacture of a new plain solid yellow-gold wedding band, including finishing and accepted return of the customer-owned article |
| How much | One completed service for one accepted band from a single qualifying customer order |
| How well | The documented alloy grade, ring size, width or profile and finish meet the agreed acceptance criteria. Record the net unpackaged band mass, even when acceptance has no mass tolerance. |
| How long or cycle | One job from accepted intake through first accepted workshop handback. Reconcile associated rework and residue dispositions to that job through the declared closing cutoff. |
| reference_flow_link | `band_manufacturing_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract manufacture of a plain yellow-gold wedding band from customer-owned gold |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | workshop and reporting period, job and custody identifiers, prior and continuing customer title, separate conversion fee, feed alloy and origin, scope of any old article converted to feed, actual route and segregation, band size and finish, measured net band mass, first accepted handback, job stock and residue fates, shared utility allocation and measurement uncertainty |

One accepted service item is the reference. The band mass and article custody are documented as a separate physical output. Keep both the single order registration and the unique accepted band identifier so reissues or corrections do not create another service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_job_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Record one completed service item when the job first meets the agreed specification and the customer accepts the new band at the workshop handback. For a reporting cohort, deduplicate eligible order and band identifiers and require a positive accepted count before normalization. |
| `net_band_mass` | physical band and metal movements | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure the accepted band after finishing with a calibrated balance with adequate resolution for the item. Exclude wrapping, labels and fixtures. Retain original reads, tare and uncertainty and record each net physical stream on its stated basis. Convert measured grams to kilograms by dividing by 1000. Treat mixed residue gross mass and its measured contained metal as separate quantities. |
| `energy_basis` | attributable electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh | Preserve the full matched meter coverage and readings, including attributable setup, standby, extraction and finishing. Convert kWh to MJ by multiplying by 3.6 when necessary. Record measurement and allocation uncertainty. |
| `service_basis` | all inventory rows | Number of items | Item(s) | Express every attributable exchange per reference flow. Keep the measured weight and the count of the physical band distinct from the service count, and retain each exchange's own numerator unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted custody of compatible, identified customer-owned solid yellow-gold feed or compatible old jewellery eligible for complete conversion to feed |
| starting_condition_role | Receipt and intake verification of customer material at the declared workshop gate |
| product_classification_scope | Separately paid service for complete new jewellery manufacture on a customer's physical gold with continuous customer title |
| recursive_input_rule | Track customer material from intake through final custody or documented disposition. Keep in-shop movement, job stock and rework inside the foreground and use the job tag to prevent cross-order substitution. |
| upstream_dataset_requirement | Connect actual provider supplies and attributable external treatment using suitable backgrounds where included. Supply the custody and measured metal-loss inventory for the owner to apply its upstream material convention once in a separate jewellery model. |
| disclosure | Declare route, site, time and handback gate, ownership, upstream linkage, provider supplies, energy coverage and allocation, and post-gate custody or fate of each residue. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `qualify_ownership_and_new_article` | scope entry | Match prior title, intake tags, production lot, separately charged work and accepted return. Classify paid formation of a new band as manufacturing and assess same-article alterations under the repair scope. The band retains its separate physical goods classification. | `unsd-cpc-3-2025`, `unsd-isic-3211`, `petra-customer-gold-band`, `victoria-jeweller-labour` |
| `include_workshop_gate` | foreground operations | Include inspection and custody receipt, necessary preparation of eligible segregated feed, forming the new article, finishing and any declared integral inside inscription, inspection, appropriate handback preparation and first accepted handback. Account for job-related setup, common supports, recovery, cleaning and rework. Include workshop or provider-arranged residue handling as attributable and document any later treatment separately from the physical service gate. | `diana-porter-heirloom-bands`, `diana-porter-grandfather-band`, `petra-customer-gold-band`, `crown-job-metal-custody`, `ghg-product-standard-2011` |
| `exclude_other_routes` | adjacent products and activities | Exclude repair, alteration, same-article refinishing, inlay of a retained piece, generic non-ferrous intermediate casting under CPC 89320, standalone refining or recovery, imitation jewellery, own-account production and any trade-in, credit or substituted-metal arrangement. Place acquisition or production of customer gold before custody and post-handoff delivery, use and end of life outside the foreground. | `unsd-cpc-3-2025`, `stephen-einhorn-custody`, `victoria-jeweller-labour` |
| `trace_foreground_fates` | transfers and releases | Keep unused alloy returned to the owner, recovered solid metal returned to the owner, rejects, captured residues and measured releases in the actual distinct destinations. Maintain holdings as stock and record third-party treatment with the receiving route and responsibility. Record measured or independently evidenced elementary releases by substance and receiving compartment. An unexplained metal difference remains unresolved. | `stephen-einhorn-custody`, `crown-job-metal-custody`, `ghg-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `band_fabricate_release` | Segregated band fabrication, finishing and handback | `required` | Each eligible single-band order at the declared workshop | Workshop service foreground from intake to accepted handback with attributable supports and disposition accounting | 1 Item(s) of the declared service |

The rows below describe identifiable exchanges. Where an actual flow differs or another material, energy carrier, packaging component, residue or elementary release crosses the boundary, record it as a separate identified exchange and retain its actual quantity, source or receiving route. A measured absence, pending evidence and a pathway outside scope have distinct meanings. Section 8 defines the job ledgers regardless of native link status.

### Process: Segregated band fabrication, finishing and handback (`band_fabricate_release`)

#### Inputs

##### Product flows

###### Compatible solid yellow-gold alloy stock (`stock_alloy_intake`)

Weigh the individually identified, already customer-owned stock on receipt. Record its grade, title and lot origin and reconcile all subsequent movement to the job.

- Selected flow: Compatible solid yellow-gold alloy stock
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `crown-job-metal-custody`, `petra-customer-gold-band`

###### Compatible unmounted yellow-gold jewellery feed (`old_jewellery_intake`)

Weigh an eligible, compatible old solid yellow-gold article separately. The job record must show complete conversion to feed, with no original component retained in the band.

- Selected flow: Compatible unmounted yellow-gold jewellery feed
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `petra-customer-gold-band`, `stephen-einhorn-custody`

###### Purchased grid electricity (`workshop_electricity`)

Record workshop equipment consumption, including attributable supports. Separate any onsite generation by documented source and use interval meter reconciliation before dividing by service count.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Cotton polishing wheel (`polishing_cotton`)

If used, allocate recorded cotton polishing-wheel consumption from stock or actual service use over its documented service life. Record a defensible material and quantity basis.

- Selected flow: Cotton polishing wheel
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Separately issued jewellery polishing-compound bar (`jewellery_polishing_compound_bar_in`)

Apply when a separate polishing-compound bar is actually issued to buff or polish the eligible yellow-gold band. Record the issued product, lot, abrasive identity, carrier and as-supplied state where verifiable. Keep distinct formulations separate. A cotton wheel or preloaded supplied article does not establish a separate compound input.

- Selected flow: Jewellery polishing-compound bar
- Flow property / unit: Mass / kg
- Amount rule: Net stock-reconciled bar draw attributable to eligible polishing, including documented unusable discard, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_band_polishing`
- Sources: `osborn-jewellery-polishing-bars`; `niosh-jewellery-manufacturing`

#### Outputs

##### Product flows

###### Contract manufacture of a plain yellow-gold wedding band from customer-owned gold (`band_manufacturing_service`)

Recognize exactly one service item for the first accepted handback of the one ring on the eligible work order. Exclude holds, rejects, abandoned orders and duplicate releases from the accepted count.

- Selected flow: Contract manufacture of a plain yellow-gold wedding band from customer-owned gold
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `petra-customer-gold-band`

###### Finished solid yellow-gold wedding band (`finished_band_custody`)

Record the net band mass after finishing for the same band accepted by the customer. Retain the measured mass, alloy grade, finish result and handback evidence.

- Selected flow: Finished solid yellow-gold wedding band
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `petra-customer-gold-band`, `diana-porter-grandfather-band`

###### Unused solid yellow-gold alloy stock returned to the customer (`unused_alloy_return`)

Record weighed stock actually returned to the owner separately from segregated stock remaining in the workshop. Keep the same intake identifier and record recipient and date.

- Selected flow: Unused solid yellow-gold alloy stock returned to the customer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `stephen-einhorn-custody`, `crown-job-metal-custody`

###### Recovered solid yellow-gold fabrication offcut returned to the customer (`recovered_solid_return`)

Weigh the recovered solid offcut when custody passes to the customer and document that fate. Keep pieces remade on the same job within its internal ledger.

- Selected flow: Recovered solid yellow-gold fabrication offcut returned to the customer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `stephen-einhorn-custody`, `crown-job-metal-custody`

###### Gold-bearing polishing dust returned to the customer (`captured_dust_return`)

Record separately contained and weighed polishing dust actually accepted by the customer. Keep its total weight and any verified gold content distinct and preserve the onward fate as unknown where unsupported.

- Selected flow: Gold-bearing polishing dust returned to the customer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `stephen-einhorn-custody`, `crown-job-metal-custody`

##### Waste flows

###### Gold-bearing polishing dust sent for external treatment (`captured_polishing_dust`)

Record segregated captured dust by net residue mass with its collection and receiving records. Report measured or supported gold content separately and distinguish recovery from disposal through actual receipt evidence.

- Selected flow: Gold-bearing polishing dust sent for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `crown-job-metal-custody`, `ghg-product-standard-2011`

###### Rejected yellow-gold band sent for external treatment (`rejected_band_treatment`)

Use only for a rejected piece actually transferred to treatment. Record custody authorization, net mass and receiving fate. Count the accepted replacement only on its first qualified handback.

- Selected flow: Rejected yellow-gold band sent for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `crown-job-metal-custody`, `ghg-product-standard-2011`

###### Spent cotton polishing wheel (`spent_polishing_cotton`)

If discarded, record the attributable net mass, known metal contamination and actual receiving route. Account for any separately measured metal content without duplicating material in the dust account.

- Selected flow: Spent cotton polishing wheel
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or allocated amount per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Separately dispatched spent jewellery polishing compound (`spent_jewellery_polishing_compound_waste`)

Use for separately collected and weighed spent compound actually sent to a verified recipient. Record its form and assay any supported metal fraction. If the material stays on a spent wheel, is carried in captured dust or is mixed into another measured shipment, keep that mass within the actual containing stream. Track reusable returns and held stock separately.

- Selected flow: Spent jewellery polishing compound waste
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable net mass of the separate managed transfer divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_band_polishing`
- Sources: `osborn-jewellery-polishing-bars`; `epa-arts-jewellery`

###### Separately dispatched aqueous residue from integrated band polishing cleanup (`spent_band_polishing_rinse_waste`)

Use only when actual preparation for first handback includes an attributable aqueous cleanup of the polished band and the spent liquid is separately weighed and dispatched for documented treatment or recovery. Record the actual cleaning medium and determine the representative metal content if claimed. Solids removed and weighed separately must be separated from the remaining liquid mass. Exclude unrelated bath liquids and later refinishing; never infer an environmental discharge from liquid management.

- Selected flow: Spent aqueous cleanup liquid from yellow-gold band polishing
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable net mass of the separate managed transfer divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_band_polishing`
- Sources: `gemoro-polish-residue-cleaning`; `epa-arts-jewellery`

##### Elementary flows

###### Filterable PM10 from band polishing released outdoors (`band_polishing_filterable_pm10_air`)

Use for independently evidenced, size-compatible filterable PM10 actually discharged outdoors from the eligible band polishing stage after any operating controls. Verify the final outlet, time coverage and source attribution, including any directly released portion if separately verified. Retain the recorded total particulate mass separately from its assayed fractions.

- Selected flow: Filterable PM10 from yellow-gold band polishing to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable mass of outdoor filterable PM10 divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_band_polishing`
- Sources: `niosh-jewellery-manufacturing`; `epa-arts-jewellery`; `epa-method-201a`

###### Assayed particulate gold from band polishing released outdoors (`band_polishing_particulate_gold_air`)

Use only where a representative assay of an actual outdoor source sample establishes particulate gold mass expressed as Au in a documented size fraction from the covered band polishing. Verify the assay on the sampled matrix, source coverage and associated discharge volume. Match any reported equivalent concentration or fraction to its actual sampled basis. Do not use incoming alloy grade, collector dust chemistry or a job-metal shortage as ambient Au evidence.

- Selected flow: Particulate gold as Au to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable discharged particulate Au mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_band_polishing`
- Sources: `epa-arts-jewellery`; `osha-particulate-element-assay`

Add an atomic elementary flow only when its substance, receiving compartment and amount have site evidence. Record actual polishing cleanup water and separately issued cleaners by their actual supply identities, quantities and fates. Retain the evidence for capture and offsite transfer, and report an unresolved discharge pathway where measurement cannot establish a release or its absence.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_and_assign_load` | equipment and shared utilities | Prefer a job meter, equipment read or documented job stock issue. For an indivisible measured shared interval, weight the eligible job by observed equipment load multiplied by its occupied time and divide by the same sum for all users of that interval. Time alone is acceptable only for demonstrably similar loads. Use the relevant physical measure for different supports, such as measured extraction airflow multiplied by time. Reconcile all shares to their original meter and keep overlapping submetered loads out of the shared remainder. Document the evidence and sensitivity of indirect shares. | `ghg-product-standard-2011` |
| `assign_failed_job_burdens` | same-order rework, rejects and abandoned work | Attribute setup, waiting, controlled recovery, rejected attempts and authorized remakes to their causal order. Keep each internal rework movement under the same tag. A wholly failed or pending job yields no completed service. Carry unfinished order burdens until its own disposition, and retain abandoned-order burdens separately unless a justified representative pool of equivalent scoped orders includes them consistently. Report both the inclusion rule and the burdens so failed work cannot disappear or be counted twice. | `crown-job-metal-custody`, `ghg-product-standard-2011` |
| `custody_without_credit` | band, returned gold and residues | The accepted service bears attributable work and supports. Account separately for the band and metal returned to the customer as custody movements, with no allocation by the gold price or refund value and no assumed recovery, avoided burden or co-product credit. Charge attributable residue treatment once to the responsible stage using actual records. Any separately sold output requires its own documented scope and allocation method. | `unsd-cpc-3-2025`, `stephen-einhorn-custody`, `crown-job-metal-custody`, `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain these standalone site ledgers with a shared deidentified job identifier. Match workshop, working period, time interval and physical material tag. Record actual calibrated measurements or the reason and uncertainty for any alternative method.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_release` | `band_fabricate_release` | Job custody and accepted reference service | Work order, custody receipt, work invoice or payment record, acceptance signoff | Deidentified order and physical lot, declaration of prior title, processing and output title terms, separately listed fee and settlement, agreed and observed size, alloy grade, profile or width and surface finish, accepted band ID and date | Match the documents to one job and confirm no substitution, retained old component or seller-supplied alloy. Record any issue corrected before handback. Require documented first customer acceptance, including dated electronic acceptance when traceable. | service items and separately recorded physical band counts | Each intake, inspection, correction and first accepted handback | Order intake through first acceptance and documented order closure | Declared workshop and its documented intake and handback points | Deduplicate each eligible job and accepted band and record one accepted service per matched handback. Retain exceptions and canceled orders separately. | Signed order or equivalent title terms, intake receipt, itemized invoice and paid-work evidence, actual check and acceptance record |
| `cp_job_metals` | `band_fabricate_release` | Received gold, released net band mass, returned metal and stock | Job metal ledger and calibrated balance record | Tag and alloy grade, form, opening and closing stocks, raw and tare readings with units, scale calibration and resolution, accepted band net mass, unused returns, recoverable solids, rejects, remakes, timestamps and receiving lot or party | Apply segregated job identification at intake. Weigh net intake, actual accepted finished band without packaging, each return or discard and the closing job stock. Maintain separate work-in-process and residue holdings without treating internal movement as an additional boundary crossing. Verify material compatibility from documented alloy evidence. | kg net mass, original reading unit retained | Each stock cutoff, receipt, disposition and accepted handback | Opening stock through final closure or declared closing stock for the same order | Segregated intake, workbench, stock and transfer points at the declared workshop | Use one physical record per outward fate. Reconcile on the same documented metal basis across the job and report any unsupported difference. | Calibration and tare records appropriate to the job mass, alloy documentation, movement tags, custody receipts and documented disposition |
| `cp_job_utilities` | `band_fabricate_release` | Metered and allocated utilities and workshop supplies | Meter intervals, equipment duty logs and stock issues | Meter, time and unit, served equipment, start and end reads, intervals, loads and occupied durations, other jobs, standby and setup, extraction coverage, consumed supply identity and amount | Record direct metering first and then the shared remainder. Reconcile with the parent meter, match equipment activity to the job or group of comparable jobs and validate load or airflow evidence. Document stock issue and actual consumption for identifiable supplies. | kWh for electricity, measured carrier or material unit for each other input, time and load in their observed units | Each matched meter interval, equipment event and attributable stock issue | Operating, setup, cleaning, idle and finishing intervals that serve the scoped order or matched group | Workshop circuits and applicable shared supports with attribution documented | Sum direct and defensible physical shares once for each separately recorded utility or material. Disclose unserved periods and unresolved shares. | Raw timed metering, coverage diagram or register, calibration or equipment evidence, reconciliation and sensitivity of attributed shares |
| `cp_fates_and_release` | `band_fabricate_release` | Residue, recoverable material and verified releases | Residue receiving records, custody receipts and site observations | Job tag, material and physical state, separate residue gross mass and supported metal content, collection point, fate, custody party, date and treatment receipt, outlet and method for actual releases, limitations | Record actual transfer and custody outcome by individual material. For heterogeneous dust or used consumables, document sampling or assay and its uncertainty before computing the contained metal. Characterize measured direct releases with the applicable site data, receiving compartment and uncertainty. Investigate an unexplained difference as a gap. | kg by stream and measured metal basis, original assay and monitoring units retained | Each collection, stocktake, transfer or monitored event | Matched job period and documented subsequent transfer, with carried stock identified | Workshop capture points and first receiving custody or measured receiving environment | Reconcile collected, returned, discarded, held and independently evidenced released mass as distinct outcomes. Track residue fate and upstream or downstream links once. | Actual custody acknowledgement or treatment receipt, calibrated weighing, assay coverage or site monitoring, detection limits and uncertainty |
| `cp_band_polishing` | `band_fabricate_release` | Separately issued compound, polishing residues and actual outdoor PM10/Au | Workbench, stock, capture, transfer and discharge records | Job and band ID, actual finishing operation, wheel and compound lot/formulation, opening and closing stock, issues, returns, capture and bypass, separate waste net weight and custody recipient, actual outlet and receiving compartment, sample time, discharge volume, fraction and laboratory Au assay including basis and detection limits | Trace identified unit materials and actual polishing to closed accepted jobs and actual separate material fates. Observe capture, recirculation and final outdoor outlet separately. At shared collectors and exhausts use disjoint intervals or independently justified attribution. | kg, original assay unit, mg/m3 and compatible m3 | Each issue, separate transfer and observed outlet interval | Matched active process and release coverage through eligible cohort close | Declared finishing area, receiving treatment and actual outdoor outlet | per reference flow | Supply and job records, separate transfer and weight, tared measurement, verified outlet matching, sample matrix, blanks and assay validation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_services` | service denominator | Count the distinct eligible orders with a unique, documented first accepted workshop handback of one band. Use the same order tags when accumulating attributable exchange totals and normalize only with a positive count. | cp_title_release, accepted job and band IDs, signed or logged handback, period cutoff | N, accepted service items | `unsd-cpc-3-2025`, `petra-customer-gold-band` |
| `assign_shared_electricity` | workshop_electricity | For each matched interval, subtract non-overlapping directly measured loads from the parent total. Multiply the measured shared remainder by the job's physical weight and divide by the sum of weights for all users in that interval. Add directly attributed energy and the interval shares once. | cp_job_utilities, matched parent and disjoint direct reads, observed load and duration weights, allowable idle basis | job-attributable electricity in kWh with coverage and uncertainty | `ghg-product-standard-2011` |
| `calculate_band_polishing_fates` | Actual compound use, managed residues, filterable PM10 and assayed particulate gold | Compound net use equals attributable opening source stock plus assigned receipts minus closing stock and usable returns, with internal reissues canceled. Use each net separately transferred waste mass once and record the supported constituent content independently. For an outdoor source use measured released mass or multiply matching outlet PM10 or Au concentration by discharged air volume with the same physical basis and interval and convert to kg. Use an assayed fraction times independently verified total only for the same representative outlet material and size basis. When Au is contained in a PM10 total, identify it as the subset; never add the same mass to the total a second time. Reconcile retained stock, custody returns, treatment, recirculation and actual outdoor release without applying collection efficiency twice. Only the supported gold content enters the elemental metal ledger. Retain gaps and do not infer emissions from that ledger's difference. Apply the original accepted-band normalization once. | `cp_band_polishing`, `cp_job_metals`, `cp_fates_and_release`, `cp_title_release` | Attributable net input and waste masses, directly supported ambient mass and Au fraction, and gaps | `niosh-jewellery-manufacturing`, `epa-arts-jewellery`, `epa-method-201a`, `osha-particulate-element-assay` |
| `normalize_job_exchange` | all inventory rows | Divide the attributable exchange total by positive N for the same cohort and period. Preserve the numerator unit and apply the same normalization basis to service and physical records. | exchange quantities including calculate_band_polishing_fates, supported shared portions, matched eligible cohort, N | quantity per reference flow with the original numerator unit | `ghg-product-standard-2011` |
| `reconcile_job_metal` | metal amounts and fate | Compare opening stock plus weighed received metal with closing stock plus accepted band, unused material returned, recovered material transferred, rejects and residues transferred, and any independently supported direct release on the same mass basis. When streams contain other matter, use the supported alloy-equivalent or elemental gold content consistently across all terms and state basis and uncertainty. Leave unexplained difference visible and distinguish it from a measured release. | cp_job_metals, cp_fates_and_release, net weights, stock, material scope, assay and custody evidence, uncertainty | job metal difference and documented uncertainty by chosen mass basis | `crown-job-metal-custody`, `ghg-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_job_chain` | acceptance and custody | Require a matched physical tag, traceable title, separately paid work, verified new article and actual handback. Document any later disposition against the original job without assigning a second service item. | Same-order receipt, production notes, fee record, acceptance register and physical custody history |
| `quality_scale_and_fates` | band mass, residue and gold balance | Use calibrated equipment of adequate resolution and consistent units and tare. Include measured uncertainty of scale, assay, sampling and stock and set a site-supported reconciliation tolerance before assessing results. Treat open disposition as stock or a disclosed evidence gap. | Scale suitability, raw reads, calibration, lot-specific assay, receipt or sampling record and dated inventory |
| `quality_attribution` | utility results and representativeness | Match meters and resource estimates to job periods and route. Report coverage, use of primary evidence, indirect load sensitivity, excluded periods and associated treatment. Assess comparability for the same route, site, feed class and order finish. | Dated meter and duty logs, direct reads, indirect calculations, stock issues and scope declaration |
| `quality_quantitative_limits` | all model quantities | The commercial examples substantiate the service route and measurement categories. Establish no transferable defaults for band weight, intake, material yield, electrical intensity, rejects, residue recovery, release quantities or processing costs. Use the actual site's data and report missing coverage. | Order-specific records and source applicability assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_contract_and_newness` | applicability | Require same-order proof of prior and continuous customer title, physical segregation and continuity, separately paid work, eligible feed, new stone-free solid plain band and first accepted handback. A substitute gold, seller stock blended into the product, same-article repair, inlay or independently traded gold route fails applicability. Seek review for missing or inconsistent site evidence. | `unsd-cpc-3-2025`, `petra-customer-gold-band`, `victoria-jeweller-labour`, `stephen-einhorn-custody` |
| `validate_reference_and_mass` | acceptance and inventory | Require one reference service output, one counted first acceptance per qualified band's order and measured positive net weight for the associated article, with alloy grade and finish confirmed. Verify a positive matched denominator and consistent row units. A goods flow, invoice count, held sample or gross mass cannot establish the service quantity. | `unsd-cpc-3-2025`, `petra-customer-gold-band`, `diana-porter-grandfather-band` |
| `validate_resources_and_fate` | utility coverage, reconciliation and dispositions | Reconcile direct plus allocated use to measured shared and dedicated inputs. Close the metal account within its evidenced uncertainty or explain and flag the unresolved difference. Require proof for each claimed return, recovery, disposal or release. A balance gap or missing monitoring cannot establish an emission or zero. | `crown-job-metal-custody`, `ghg-product-standard-2011` |
| `validate_linked_data` | native identities and intended use | Confirm native flow identity and compatible property and unit for each linked exchange and for the service reference. Report unverified identities and checks that could not be completed. Require independent applicable evidence for hallmark, recycled-content, metal savings or a complete jewellery footprint claim. | `unsd-cpc-3-2025`, `ghg-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the evidenced workshop service after applicable review |
| downstream_use | Link once as the conversion stage of a matching customer-owned wedding band model. Account for physical gold and applicable upstream material separately and once. |
| allowed_use | Assessment of the declared workshop route, customer ownership, segregated feed, new plain solid band, fit and finish, acceptance and first handback |
| excluded_use | Complete jewellery life cycle, sale of a gold band, representative repair or refining service, gold sourcing claim, hallmark verification or generic footprint claim for recycled gold |
| required_metadata | Job and custody linkage, evidence for fee and title, workshop and period, feed grade and origin, route, accepted band specification and net weight, stock and disposition, electricity coverage and shared-load basis |
| required_quality_disclosure | Measurement, material reconciliation and allocation uncertainty, separately modelled treatment, background linkage, identity verification and incomplete coverage |
| update_trigger | Material route, ownership regime, significant finish or fabrication change, changed custody or disposal route, acceptance method, or resource or measurement coverage change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF pp. 189, 470, 473, 480, 485 and 487. Separate precious-metal goods, jewellery repair, ownership and fee of outsourced manufacture, basic precious-metal manufacture, jewellery or imitation jewellery services, and non-ferrous intermediate casting. |
| unsd-isic-3211 | official_guidance | [UNSD ISIC Rev.4 class 3211](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3211) | Precious-metal jewellery manufacturing activity and the historical CPC 2.1 correspondence to 88902. The CPC 3.0 explanatory notes govern the current service boundary. |
| diana-porter-heirloom-bands | literature | [Diana Porter, Bespoke Stories – Alex](https://www.dianaporter.co.uk/blogs/news/bespoke-stories-alex) | The separately described polished heirloom-gold wedding band made for James supports the finished article and an integrated inside inscription. The other ring in the account is gem-set. |
| diana-porter-grandfather-band | literature | [Diana Porter, Bespoke Stories – Josie & Phil](https://www.dianaporter.co.uk/blogs/news/josie-phils-bespoke-wedding-rings-story) | Report of Phil's newly made, polished wedding band made from his grandfather's gold. The case documents the article and material origin qualitatively. |
| petra-customer-gold-band | extension_guidance | [Petra Jewellery, Remodelled plain band](https://petrajewellery.com/remodel-collection/remodelled-plain-band) | Published work quotation to make a plain wedding band from customer's own gold and separately priced optional stone setting. The stated quantity and price concern the supplier's specific example. |
| stephen-einhorn-custody | extension_guidance | [Stephen Einhorn, Knowledge Base, bespoke jewellery](https://www.stepheneinhorn.co.uk/pages/knowledge-base) | Individual customer gold batches, unused-metal return or agreed disposition, with extra supplier metal possible in its wider offering. |
| victoria-jeweller-labour | extension_guidance | [Victoria Jeweller, Frequently Asked Questions, remodelling and custom design](https://www.victoriajeweller.com.au/faq-custom-jewellery-designers) | Separate labour charge for a simple new design with customer gold, distinct from the trade-in route. |
| crown-job-metal-custody | extension_guidance | [Crown Jewelry Casting, Terms and Precious Metal & Customer Materials Policy](https://www.crownjewelrycasting.com/legal) | Commercial practices for weighed customer material receipts, job-level processing records for weights, returns and losses, customer custody, and invoicing. The wider offering includes industrial casting and other alloy and finishing choices. |
| niosh-jewellery-manufacturing | official_guidance | [NIOSH, Jewelry Manufacturing](https://stacks.cdc.gov/view/cdc/178956/cdc_178956_DS1.pdf#page=8) | Printed pp. 339–342, finishing and Table 2, describe separate abrasives and airborne particulate mechanism. No occupational quantity is transferred. |
| osborn-jewellery-polishing-bars | handbook | [Osborn, Jewellery Polishing Compound Bars](https://www.osborn.com/en-us/brands/dialux~b22407) | Documents separately supplied bar forms, including products applicable to gold. Actual formulation, grade and amount remain job-specific. |
| epa-arts-jewellery | official_guidance | [US EPA, Environmental Health and Safety in the Arts](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1003I69.TXT) | §5.3 and Metal Dusts discussion show jewellery cleanup, polishing particles and residuals. No other material or downstream finish is carried into this route. |
| gemoro-polish-residue-cleaning | handbook | [GemOro Jewellery Ultrasonic Cleaner Manual, p. 15](https://products.riogrande.com/content/Instruction-Sheets/GemOro-Ultrasonic-ThreeQuart-IS.pdf#page=15) | Manufacturer example of aqueous removal of polishing products from gold. No installed equipment, cleaning product or waste fate is assumed. |
| epa-method-201a | official_guidance | [US EPA, Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | §§1–3 establish an example size-specific filterable particulate mass method at stationary outlets. |
| osha-particulate-element-assay | official_guidance | [OSHA Method ID-121, airborne particulate element assay](https://obis.osha.gov/dts/sltc/methods/inorganic/id121/id121.pdf#page=2) | §§1 and 1.3 cover Au elemental mass on filters and distinguish elemental testing from particle size or compound identification. Actual outlet sampling requires independent verification. |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Chapters 8–10 for collection of site data, subdivision and physical allocation, quality and uncertainty. No workshop operating values are drawn from the standard. |
