---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of complete manual rain umbrellas

## 1. Scope and Applicability

Use this gate-to-gate rule when a customer supplies finished woven polyester cloth and new straight-shaft frames to a workshop for a conversion fee. The customer retains title to both principal inputs, work in progress and all finished umbrellas. The workshop cuts and sews the canopy, fits it to the frame and delivers complete working umbrellas back to the customer. Measure one closed order lot of a single model and revision.

A fabric panel or a sewn canopy delivered loose fails the completion test. Even a canopy and a frame shipped together fail it if they have not been fitted and checked as a working umbrella. A contract described as OEM can be a purchase of goods. Verify title and settlement independently of the commercial label.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c` |
| classification_refs | Narrower service within other manufacturing n.e.c. Classify the integrated order by its complete umbrella output. Assess separately contracted textile work independently. |
| covered_products | Paid conversion of customer stock into new hand-opened straight-shaft rain umbrellas with a single polyester canopy. |
| excluded_products | Purchases of finished goods, detached covers, frame-only work, separate printing, repairs, re-covering, folding or automatic umbrellas, garden parasols and toys. |
| representative_product | One workshop service for a manual umbrella with a steel-rib frame, sewn canopy, plastic rib tips and a screw-on plastic handle. |
| production_route | Receive cloth and preassembled frames, cut panels, sew and finish the canopy, attach tips, fit the canopy, fasten the handle, inspect and release the assembled article. |
| market_state | Complete new umbrella first accepted and physically handed back at the workshop gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Manufacture and return of a complete manual rain umbrella from customer-owned cloth and frame. |
| How much | One service for one distinct accepted umbrella handed back. |
| How well | Confirm the ordered fabric and frame revision, panel fit, seam integrity, canopy tension and secure tips and handle. Record successful manual opening, retention in the open position and closing under the agreed acceptance plan. |
| How long or cycle | One closed production lot from receipt through first handback, waste transfer and reconciliation of stock and rejects. Include pre-release rework and repeated checks. |
| reference_flow_link | `umbrella_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for one accepted complete manual rain umbrella |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Principal and workshop, order and lot, site and dates, title terms and fee settlement, model revision, cloth specification and finish, frame construction and rib count, tips and handle, acceptance criteria and results, unique handback count, stock reconciliation, metering and allocation, packaging and waste destinations |

Keep the required qualifiers in the foreground package or a traceable controlled annex. Missing qualifiers leave the reference definition incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_count` | Service | Number of items | item | Count distinct first-accepted handbacks N. Require a positive integer. Rechecks, payment instalments and packing units never increase N. |
| `weighed_mass` | Materials and physical handbacks | Mass | kg | Use calibrated scales, subtract tare once and record moisture conditions. Weigh issued and returned stock separately. Weigh the accepted lot without shipping packaging. Do not infer mass from a catalogue or panel count. |
| `meter_basis` | Electricity | Energy | MJ | Convert attributable imported kWh to MJ once at 3.6 MJ per kWh. The native energy property label on the specified grid flow does not call for a fuel heating value or efficiency conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified finished cloth and new bare frames enter workshop custody for the same order. The frame includes the straight shaft, runner, stretchers, ribs and crown fastening system. |
| starting_condition_role | Record ownership, receipts and opening stocks separately from workshop purchases. No further cloth finishing or frame fabrication occurs here. |
| product_classification_scope | The fee covers production and return of a functional whole umbrella. The sewn canopy is an internal intermediate. |
| recursive_input_rule | Cancel matched internal transfers. Do not buy back the same service, count a sewn canopy in addition to its cloth or duplicate components of a supplied frame. |
| upstream_dataset_requirement | Preserve the customer's net material requirements, including losses, for one upstream link in the customer's model. Link workshop purchases, energy and treatment once at their actual boundaries. Avoid overlapping whole-umbrella production. |
| disclosure | State the lot boundary, ownership checks, supplied assemblies, included activities, metering scope, unverified identities, exclusions and links outside the gate. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `contract` | Eligibility | Match title terms, receipt and issue ledgers, work in progress, acceptance, dispatch and a separately identifiable paid conversion fee on the same order. Exclude provider ownership of the principal inputs or output. Historical accounts of paid work do not qualify a particular lot. | `cpc3`, `susino` |
| `whole_article` | Service classification | Require one integrated commission ending in fitted working umbrellas. The manufacturing activity follows the umbrella class. Separate textile fabrication needs its own assessment. Goods headings distinguish complete umbrellas and loose covers but cannot establish a service contract. | `cpc3`, `isic3290`, `isic1392`, `hs66` |
| `workshop` | Foreground | Include receiving, setup, handling, marking, cutting, stitching, securing tips and canopy, installing the handle, inspection, attributable standby, failed work, recuts, packing if performed and waste handling through transfer. Exclude external transport, upstream production, off-site treatment, use and after-sales work. Add each extra input, packaging material, reject (including non-waste returns), withdrawal and direct release separately with property, quantity, source or destination and evidence. Normalize each once by the lot count. Document absence and keep missing measurements open. | `etin`, `classic`, `ilcd` |
| `profile` | Configuration | Select a plain single-layer canopy, a supplied frame with its own top fastening, sewn-on plastic tips and a threaded handle. Exclude on-site printing, coating and adhesive bonding. Record any extra trim separately. These are scope choices for this PCR. | `etin`, `classic` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `umbrella_job` | Manual umbrella manufacture and handback | `required` | Each qualifying lot | Integrated workshop service | 1 item |

### Process: Manual umbrella manufacture and handback (`umbrella_job`)

Track cutting, sewing and final fitting within the same account. Keep owner stock and physical handback as custody records, separate from service purchases and sales. Add each actual extra input, packaging material, rejected stream (including non-waste returns) and direct release individually with its property, quantity, destination and evidence. Apply the lot normalization to every extra row. Document non-applicability and leave missing observations open.

#### Inputs

##### Product flows

###### Customer cloth (`cloth`)

Weigh the specified finished roll stock released to cutting. Keep recuts in the net issue and return reusable remnants to stock.

- Selected flow: Finished woven polyester umbrella cloth
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net cloth issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `classic`, `etin`, `ilcd`

###### Customer frame (`frame`)

Weigh preassembled frames net of returns. Reconcile unit counts to completed umbrellas and separate damaged frames.

- Selected flow: Manual straight-shaft steel-rib umbrella frame
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net frame issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `classic`, `ilcd`

###### Sewing thread (`thread`)

Use cone weights before and after sewing, correcting for cores and returned thread. Include seam corrections and hand ties.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net thread issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `etin`, `ilcd`

###### Rib end fittings (`tips`)

Weigh plastic tips sewn to the canopy. Cross-check installed counts against rib positions and account separately for damaged tips.

- Selected flow: Sew-on plastic umbrella rib tip
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net tip issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `etin`, `ilcd`

###### Grip (`handle`)

Use the net issued mass of screw-on handles. Confirm the shaft arrives without this part.

- Selected flow: Screw-on plastic umbrella handle
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net handle issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `etin`, `ilcd`

###### Purchased electricity (`grid_power`)

Use this identity only for Chinese grid-average AC consumption delivered to the user below 1 kV. Record other electricity supplies separately with the matching region and voltage.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times attributable kWh / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ilcd`, `nist`

###### Dispatch carton (`carton`)

If supplied for release, weigh empty cartons used for this lot. Track separators, tape and unused returns separately.

- Selected flow: Corrugated fibreboard shipping carton
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net carton issue in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stock`
- Sources: `etin`, `classic`

#### Outputs

##### Product flows

###### Paid conversion (`umbrella_service`)

Count each accepted complete umbrella physically released once. Only this service is the quantitative reference.

- Selected flow: Toll manufacturing service for one accepted complete manual rain umbrella
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_accept`
- Sources: `cpc3`, `susino`

###### Physical handback (`handback`)

Weigh complete accepted articles as a custody check. Do not link this mass to a second product supply, credit or sale.

- Selected flow: Complete straight-shaft manual rain umbrella
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Unpacked accepted mass in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_accept`
- Sources: `classic`, `ilcd`

##### Waste flows

###### Segregated polyester cutting waste (`offcuts`)

Use this identity only for single-polymer thermoplastic polyester fabric cutting waste collected at plant. Verify the finish and receiver evidence for suitability for mechanical melt pelletizing, chemical depolymerization or incineration with energy recovery. Record incompatible or unverified waste separately without this identity.

- Selected flow: Waste synthetic-fiber woven and nonwoven fabric `ad17cdd6-4610-557e-a63e-fb2f853a7702`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Transferred eligible offcut mass in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residues`
- Sources: `etin`, `ilcd`

###### Discarded thread (`thread_ends`)

Weigh separated thread ends at handoff. Never count them again in fabric offcuts. If discarded together record the actual mixed stream once instead of both separated rows.

- Selected flow: Waste polyester sewing thread
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Transferred thread waste in kg / N
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residues`
- Sources: `etin`, `ilcd`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sole_output` | Customer property | Return of customer property fulfils the service. Assign no co-product share to that return. Carry all in-scope losses and pre-release failures with the accepted output. No automatic recycling credit is allowed. Independently saleable co-products are outside this profile. | `cpc3`, `ilcd` |
| `shared_power` | Workshop energy | Subdivide by job and machine first. For a shared residual use a measured physical driver such as metered operating time on equivalent loads, verified against demand. Separate unequal loads and idle states. Include all users of the residual pool. Reject unsupported allocation by fee or turnover. | `ilcd` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_accept | umbrella_job | service and handback | order and release register | title, fee, lot, revision, acceptance, unique releases, net handback mass, dispatch | Join acceptance to first physical release, check settlement, count and weigh without packing | item and kg separately | each release and close | full lot | workshop gate | per reference flow | signed acceptance and reconciled dispatch |
| cp_stock | umbrella_job | individual inputs | stock and issue tickets | owner, material, lot, opening, receipts, unused returns, closing, tare, counts, rejects | Weigh and count each material separately, reconcile recuts, internal transfers and fitted quantities | kg with supporting counts | each movement | full lot | stores and workstations | per reference flow | calibrated scales and signed stocktake |
| cp_energy | umbrella_job | electricity | meter log | import readings, resets, multipliers, dedicated loads, shared pool coverage, drivers, users | Reconcile corrected interval readings and invoices, verify drivers and separate all supplies | kWh | each metering interval | all attributable intervals from receipt through lot closure, including setup, inspection, handback and waste transfer | workshop and shared loads | per reference flow | meter reconciliation and load study |
| cp_residues | umbrella_job | individual wastes | transfer register | lot, stream, net mass, finish, receiver, destination, date | Separate reusable returns, weigh each waste at transfer and check receiver scope | kg | each transfer | through lot closure | waste handoff | per reference flow | transfer notes and weigh tickets |
| cp_balance | umbrella_job | physical reconciliation | lot balance | material identity, net inputs, accepted contents, packaging, returns, rejects, waste, releases, uncertainty | Trace fitted components, reconcile the net article weight, verify other exchanges by direction and destination | kg for mass, native unit for other exchanges | each sublot and close | complete lot | entire workshop boundary | per reference flow | signed balance and reconciliation of exceptions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| denominator | umbrella_service | N counts only distinct complete first-accepted handbacks on the closed lot. Require no open work, undisposed rejects or unconfirmed release. Withhold the result if N is zero. | cp_accept, cp_balance | Positive lot count N of distinct accepted handbacks (items) | cpc3, classic |
| net_issue | each input material i | Q_i = opening usable stock + receipts − unused returns out of the lot − closing usable stock. Count a reusable remnant in only one deduction. Reconcile Q_i to net issues including recuts. Keep disposed losses in Q_i. | cp_stock, cp_accept | Q_i / N in kg per reference flow | ilcd |
| power_share | each grid supply | Within each interval, R = imports − all dedicated amounts included in that meter. Require nonnegative consumption amounts and R. If R is positive add R × job driver / total driver to the dedicated job amount. Only for R > 0 require nonnegative drivers with a positive sum and shares summing to one. For R = 0 use only the dedicated amount without division. Sum attributable kWh across disjoint intervals, multiply by 3.6 once and divide by N. | cp_energy, cp_accept | MJ per reference flow | ilcd, nist |
| custody | physical handback and waste | Divide each independently weighed total by N once. Record additional exchanges individually at their attributed lot totals divided by N. Retain the same denominator for failures and rework. | cp_accept, cp_residues, cp_balance | quantity of each exchange per reference flow | ilcd |
| mass_check | net physical inputs | At lot level sum Q_i for mass inputs and subtract net accepted articles, outgoing packaging, non-waste rejected returns, waste and any mass releases. Use disjoint exits. Reconcile per material and in total. Never deduct unused returns twice. For accepted umbrellas handed back, verify N installed frames, N handles and N times the approved rib count in installed tips. Account separately for rejected parts and replacements during rework. | cp_stock, cp_accept, cp_residues, cp_balance | signed residual in kg and count checks | etin, classic, ilcd |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort` | Order | Use one model, bill revision, site and lot. Separate unrelated jobs. Record actual quantities and any limitations. A public example supplies no default yield, mass or service fee. | Order and production file |
| `trace` | Inventory | Verify cut logs, stock movements, handbacks and meter periods against the same lot. Explain differences within documented uncertainty. Investigate larger differences before use. Never balance with invented scrap. | Calibration, stocktake and receiver records |
| `binding` | Flow identity | Verify each applicable native identity, flow type, delivery condition, geography, property and unit before exchange-linked use. Distinguish measured zero, verified absence and unavailable data. | Flow records and coverage statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `eligibility` | Order | Reject missing evidence of continuous ownership, a separate fee, a complete working article, first acceptance or handback. Exclude goods purchases and detached or unfitted outputs. | `cpc3`, `susino`, `hs66`, `isic3290`, `isic1392` |
| `lot_integrity` | Counts and mass | Reject duplicate releases, mixed lots, unclosed stocks, double deductions, missing exchanges, unexplained imbalances or use of a custody row as another functional product. | `classic`, `etin`, `ilcd` |
| `attribution` | Scaling and links | Reject overlapping loads, unsupported shares, unmatched flow substitutions, repeated energy conversions and a second division by the lot count. | `ilcd`, `nist` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional workshop service per accepted complete manual rain umbrella. Use as a secondary_dataset only for the matching order and customer. Exclude use as a generic background_dataset. |
| downstream_use | Link once to the matching customer's product system. Account for supplied materials, transport and treatment once at the declared interfaces. |
| allowed_use | Verified toll work matching the full configuration, title and return conditions. |
| excluded_use | Stand-alone umbrella footprint, detached canopy contracts, repair, fee-based estimation and extrapolation to unrelated manufacturing services. |
| required_metadata | All reference qualifiers, material and ownership ledgers, physical balances, meter attribution, flow bindings and supporting records. |
| required_quality_disclosure | State coverage, uncertainty, exclusions, unresolved identities, allocation limits and any restrictions on evidence access. |
| update_trigger | Reassess changes in title, fee basis, model, frame or cloth, processing scope, energy source, packing, acceptance or waste destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc3 | official_guidance | [UNSD, CPC 3.0, October 2026 pre-edited white cover, printed pp. 452, 803–804, 807, 818–819](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf), retrieved 2026-12-10 | Division 88, activity alignment, textile and residual service subclasses, and goods comparison. The narrow service profile is a PCR decision. |
| isic3290 | official_guidance | [UNSD, ISIC Rev. 4 class 3290, explanatory note and correspondence](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/3290), retrieved 2026-12-14 | Umbrella manufacturing activity. The CPC 2.1 correspondence is historical corroboration only. |
| isic1392 | official_guidance | [UNSD, ISIC Rev. 4 class 1392, explanatory note and correspondence](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/1392), retrieved 2026-12-14 | Made-up textile activity comparator. No ruling on a particular detached cover. |
| hs66 | official_guidance | [WCO, HS 2022, Chapter 66, Note 2 and headings 66.01 and 66.03](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1266_2022e.pdf?la=en), retrieved 2026-12-02 | Distinction between complete goods and loose covers only. |
| susino | literature | [Susino Umbrella Co., IPO prospectus of intent, 7 September 2007, pp. 5-1-86–87, outsourcing arrangements and pricing](https://static.cninfo.com.cn/finalpage/2007-09-07/31444980.PDF), retrieved 2026-12-14 | Historical material-supplied processing fees for manual umbrellas and direct purchase comparison. Title, configuration and acceptance need lot records. |
| etin | handbook | [Etin Hong Kong, Manufacturing process, cutting through packaging](https://www.etin.com.hk/store/index.php/etin-knowledge/manufacturing-process), retrieved 2026-12-14 | Sewing, tips, attachment to ribs, handle fitting, inspection and packing options. |
| classic | handbook | [Classic Umbrellas, How Umbrellas Are Made, production stages, manual model and inspection](https://www.classicumbrellas.com/blogs/news/how-umbrellas-are-made), retrieved 2026-12-14 | Manual steel-rib polyester example, panel cutting, fitting, inspection and conditional printing. No universal rib count. |
| ilcd | handbook | [European Commission JRC, ILCD Handbook, General guide for Life Cycle Assessment, Detailed guidance, March 2010, §§7.4.2.6, 7.4.2.9, 7.4.2.11, 7.9.2–3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), retrieved 2026-11-20 | Reference amount, scaling, quality checks, subdivision and physical attribution. Lot equations are specific to this PCR. |
| nist | official_guidance | [NIST, SP 811, Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), retrieved 2026-12-03 | Unit conversion only. |
