---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.military-fighting-vehicle-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Military fighting vehicle manufacturing services under customer ownership

## 1. Scope and Applicability

This rule accounts for the environmental exchanges of one completed service lot. It applies retrospectively when an authorized reviewer can verify the whole account in confidence. Use the classification already certified by the responsible party. Do not infer eligibility from the purchaser, the provider's industry or a procurement notice.

Define the lot in the service agreement before measurement. One principal engages one provider at one site for a complete service covering new output. The principal owns the principal physical inputs, work in progress and entire output continuously. The provider receives a separately evidenced service fee. The lot can span several accounting periods. It closes only after first acceptance and handback of all conforming output, reconciliation of all other dispositions and final settlement of the fee.

The classification includes outsourced portions as well as whole services. This PCR restricts coverage to complete lots with a single final account. Its closure tests, counting unit and confidentiality rules are methodological choices. They imply no observed transaction or typical consumption.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.military-fighting-vehicle-manufacturing-services` |
| classification_refs | Narrower subset of the manufacturing service in the manifest. Require an authorized attestation of the subclass for this lot. |
| covered_products | Fully settled service for new, customer-owned output first accepted and handed back under one agreement. |
| excluded_products | Sale of provider-owned goods, partial services, stand-alone inspections, subsequent support, work on existing goods, unresolved ownership and inseparable mixed contracts. |
| representative_product | One completed lot of military fighting vehicle manufacturing services with customer ownership throughout. |
| production_route | Open custody and service accounts, reconcile attributable environmental records across periods, confirm first acceptance and handback, then close the accounts. |
| market_state | Completed fee-based service at the provider gate, before external distribution. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete manufacturing service for one predeclared customer-owned lot in the covered subclass. |
| How much | One settled service lot regardless of the number of documents, interim acceptances or payment instalments. |
| How well | Authorized sign-off confirms complete contractual acceptance and handback, continuous ownership, a separately paid fee and reconciled custody and environmental accounts. |
| How long or cycle | One cycle from opening custody through final handback and account closure. Later settlement verifies eligibility without extending the physical service boundary. |
| reference_flow_link | `settled_lot` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete military fighting vehicle manufacturing service for one settled customer-owned lot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Protected lot key and scope revision, authorized subclass confirmation, single principal and provider boundary, site scope and period coverage, ownership continuity, fee settlement, first acceptance and handback, disposition and carryover reconciliation, allocation basis, review and disclosure status |

Keep all qualifiers in the controlled data package or its linked restricted annex. Missing qualifiers make the reference definition incomplete. A public summary cannot replace that package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_once` | Closed service | Number of items | item | Record one item only after the closure tests pass. Never count physical articles, years, invoices or milestones as service items. A reopened account supersedes the previous result. |
| `energy_basis` | Purchased grid electricity | Energy | MJ | Retain imported kWh and convert once using 3.6 MJ per kWh. Keep any exports separate. |
| `volume_basis` | Tap water and sanitary transfers | Volume | m3 | Use independent measured volumes at each transfer. Do not infer outflow from purchases. |
| `mass_basis` | Direct releases and custody balances | Mass | kg | Use verified mass on a consistent basis, deduct tare from gross weights once and retain measurement uncertainty. Keep species mass distinct from impact indicators. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First receipt in custody of the principal's physical inputs for the declared new service lot. |
| starting_condition_role | Opens the lot ledger. Require complete preceding records when the first reporting extract begins later. |
| product_classification_scope | One independently attested CPC 3.0 88825 lot of complete service for new output at one site under one agreement. One principal retains title to all principal inputs, work in progress and output through first accepted handback by one provider. Require separate fee settlement. Exclude goods sales, partial services, stand-alone inspections, subsequent support, existing goods, uncertain ownership and inseparable bundles. Require the service output. The four environmental rows are conditional on matching exchanges. Document absence, distinguish measured zero from missing data and add other exchanges individually. |
| recursive_input_rule | Cancel internal transfers in matched pairs. Keep their environmental burdens. Exclude overlapping external stages and prevent a link back to this same service. |
| upstream_dataset_requirement | Preserve separate links for provider purchases, customer supply, transport and downstream treatment. The customer's model accounts for supplied inputs including losses once, outside this service. Avoid any overlapping finished-goods inventory. |
| disclosure | Retain records with the authorized holder. Disclose only separately cleared aggregates and limitations. Omit party identities, order details, physical counts and technical information from public outputs. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `eligibility` | Evidence chain | Within the protected records, match the same lot across classification, title, custody, first acceptance, physical handback and settlement. Require a reconciled split of bundled payments. Reject any provider ownership of the principal inputs, work in progress or finished output. | `unsd-cpc3`, `ilcd-2010` |
| `activity_window` | Gate-to-gate account | Include attributable site activity from receipt through handback and disposition, including shared utilities, losses, failed work, corrections, standby and on-site waste handling. Separate external transport, upstream supply, off-site treatment, later services and use. Financial close adds no further physical activity. | `ilcd-2010` |
| `coverage` | Completeness | Reconcile environmental registers to the covered periods. Require one distinct entry for every actual external exchange with identity, direction, property, quantity, evidence and destination or source. Keep ownership movements in a separate custody ledger. Only the service output is unconditional. Use each of the four environmental rows only for a matching exchange. Distinguish documented absence, measured zero and missing data. Add all other purchases, withdrawals, waste and releases individually under the same period attribution, accrual and lot closure rules. Unsupported shares block closure. | `ilcd-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `service_account` | Closed service lot | `required` | Each qualifying lot | Single retrospective site account | 1 item |

### Process: Closed service lot (`service_account`)

Only the service output is unconditional. Test each other row for applicability. Document absence, distinguish a measured zero from a gap and extend the restricted inventory for all additional purchases, wastes and releases individually. Use the same attribution and closure rules for each additional exchange. A site total without a supported lot share cannot complete the account.

#### Inputs

##### Product flows

###### Electricity delivered from the grid (`grid_import`)

Use metered imports at the user boundary. Match the supply region, delivery voltage and electrical energy property before linking. Separate on-site supply.

- Selected flow: Grid electricity, alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Cumulative attributed amount E_i for the settled lot
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grid_import`
- Sources: `ilcd-2010`, `nist-811`

###### Metered water supply (`water_in`)

Verify the delivered volume with the supplier. Match delivery coverage and location before linking. Distinguish purchased water from direct abstraction.

- Selected flow: Tap water delivered to user
- Flow property / unit: Volume / m3
- Amount rule: Cumulative attributed amount E_i for the settled lot
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_in`
- Sources: `ilcd-2010`

#### Outputs

##### Product flows

###### Service completion (`settled_lot`)

Count the complete settled service once. The physical handback remains in the custody account.

- Selected flow: Complete military fighting vehicle manufacturing service for one settled customer-owned lot
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_settled_lot`
- Sources: `unsd-cpc3`, `ilcd-2010`

##### Waste flows

###### Sanitary wastewater transferred for treatment (`sewer_out`)

Use independent transfer records for segregated sanitary wastewater sent to an external receiver. Exclude mixed streams and direct environmental discharges from this row.

- Selected flow: Untreated sanitary wastewater for off-site treatment
- Flow property / unit: Volume / m3
- Amount rule: Cumulative attributed amount E_i for the settled lot
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sewer_out`
- Sources: `ilcd-2010`

##### Elementary flows

###### Direct fossil carbon dioxide to air (`fossil_air`)

Use verified current direct fossil emissions to unspecified outdoor air only. Record other compartments and biogenic emissions separately. Exclude indirect power emissions from the direct account.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Cumulative attributed amount E_i for the settled lot
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fossil_air`
- Sources: `ilcd-2010`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_first` | Shared records | Subdivide by exchange and period. Assign dedicated readings first. For each remaining shared pool use a verified physical driver that explains that exchange, such as independent metered demand over the same interval. Cover every recipient including unrelated activity. | `ilcd-2010` |
| `no_proxy` | Missing drivers | Reject unsupported shares. Fees, payment timing and physical output counts cannot substitute for causal records. Never use a burden share as a physical yield. | `ilcd-2010` |
| `sole_function` | Other outputs | The service is the only function. Goods returned to their owner have no separate sales allocation. Keep waste handoffs and losses without automatic credits. An independent co-product or inseparable second function requires a different method. | `unsd-cpc3`, `ilcd-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_settled_lot | service_account | settled_lot | restricted statement | lot key, scope, title, subclass, service fee, acceptance, handback, exceptions | Authorized independent reviewer matches all underlying records at source | item | each milestone and close | opening to settlement | one provider site | per reference flow | signed closure statement |
| cp_grid_import | service_account | grid_import | import meter | start, end, multiplier, reset adjustments, invoice | Verify corrected differences against purchased imports | kWh | each meter interval | full activity window | user boundary | per reference flow | calibrated readings and bills |
| cp_water_in | service_account | water_in | supply meter | opening, closing, adjustments, invoice | Reconcile corrected differences and supplier records | m3 | each supply interval | full activity window | water inlet | per reference flow | verified meter history |
| cp_sewer_out | service_account | sewer_out | transfer record | accepted volume, date, stream, destination | Match measured volume and receiver acknowledgement | m3 | each handoff | full activity window | sewer transfer | per reference flow | reconciled transfers |
| cp_fossil_air | service_account | fossil_air | emissions register | direct fossil mass, period, compartment, uncertainty | Verify fossil origin and sum nonoverlapping mass records | kg | each reporting interval | full activity window | direct site releases | per reference flow | verified release statement |
| cp_shares | service_account | all environmental exchanges | period ledger | exchange, unit, totals, dedicated readings, recipient drivers, opening, additions, release, closing | Reconcile all users and every extra exchange against independent totals. Retain evidence for interval splits and unit conversions | unit of each exchange | every interval and close | complete lot history | site and lot | per reference flow | signed carryover and pool reconciliation |
| cp_balance | service_account | custody and physical balances | stock and movement ledger | opening, entries, transfers, returns, waste, releases, closing, uncertainty | Verify disjoint movements on each conserved basis and cancel matched internal transfers | kg for mass or m3 for water | each movement and close | complete lot history | matched boundaries | per reference flow | independent balance statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_lot | settled_lot | Require a nonempty first-accepted handback and full closure of the predefined scope. Withhold the result while any eligibility, settlement or balance test is open. | cp_settled_lot, cp_balance, cp_shares | 1 item | unsd-cpc3, ilcd-2010 |
| standardize | grid_import | Convert corrected import readings and dedicated amounts in kWh to MJ by multiplying by 3.6 once before attribution. Keep native MJ unchanged. | cp_grid_import | electricity in MJ | nist-811 |
| attribute | each environmental exchange i in interval t | For each disjoint pool subtract all included dedicated amounts from its total to obtain residual R. For R positive use the lot driver d divided by total driver T over all recipients. Require nonnegative records, positive T and shares summing to one. Omit zero residuals. A_it = dedicated lot amount + sum over pools of R × d / T. Reconcile all assignments to the original totals. | cp_shares, cp_grid_import, cp_water_in, cp_sewer_out, cp_fossil_air | A_it in the exchange unit | ilcd-2010 |
| carry | each exchange over the complete lot | Closing carry = opening carry + A_it − amount released. Start at zero and carry each closing balance into the next interval. Release nothing until closure, then release the full balance once and require zero remaining. E_i = sum over t of A_it. Retain actual occurrence dates. Do not divide again. | cp_shares, cp_settled_lot | E_i per reference flow | ilcd-2010 |
| reconcile | each conserved quantity | Residual = opening + external entries − closing − disjoint external exits. Include accepted handback, returns, transfers, waste and releases once on compatible bases. Reconcile water storage, other inflows, transfers, discharges and consumption separately. Require no unaccounted custody remaining at closure. | cp_balance | signed residual and uncertainty | ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `continuity` | Intervals | Use complete, nonoverlapping coverage. Split intervals crossing a boundary only with supported records. Investigate residuals against documented measurement uncertainty and explain any accepted difference. Never force a balance by entering a speculative loss. | Dated reconciliations and uncertainty records |
| `assurance` | Confidential evidence | An independent authorized reviewer must inspect the records with the holder and attest to scope, joins, completeness, calculations and outstanding limitations. If access or traceability is insufficient, leave the result unverified and withhold it. | Restricted package and signed assessment |
| `specificity` | Every exchange | Verify temporal and geographic fit, delivery state, direction, flow property, unit, evidence and destination before linking a dataset. Keep unsupported identities unresolved. | Exchange register and dataset checks |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `one_lot` | Reference | Reject duplicate, open, retrospectively regrouped or partly settled lots. Require one valid scope revision and all qualifiers tied to the same evidence chain. | `unsd-cpc3`, `ilcd-2010` |
| `no_double_count` | Reconciliation | Reject omitted periods, duplicate records, negative pools or balances, unsupported drivers, unexplained differences and multiple releases. Verify each cumulative amount against its original records and the final release. | `ilcd-2010` |
| `usable_record` | Application | Reject incomplete inventories, missing assurance or unverifiable substitutions. Resolve each applicable native flow before exchange-linked use. Require separate clearance for any disclosure, including aggregates. | `ilcd-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Restricted attributional inventory of one complete settled service lot. Use as a restricted secondary_dataset only for that lot. Exclude use as a generic background_dataset. |
| downstream_use | Link once to the same principal's matching account with separate customer supply and treatment links. |
| allowed_use | Authorized retrospective environmental accounting for the exact declared scope. |
| excluded_use | Per-vehicle results, scaling between lots, comparisons of unlike services, price proxies and claims about a complete product footprint. |
| required_metadata | All reference qualifiers, period links, flow identities, conversions, allocation evidence and review version in the protected package. |
| required_quality_disclosure | Report coverage, uncertainty, limitations and restrictions within the authorized audience. Withhold any uncleared result. |
| update_trigger | Reopen and replace the prior result after any scope, title, settlement, handback, inventory or allocation correction. Repeat independent verification. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3 | official_guidance | [UNSD, Central Product Classification Version 3.0, October 2026 pre-edited white cover, printed pp. 803–804 and 817 (PDF pp. 804–805 and 818)](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf), retrieved 2026-12-10 | Division 88 and the subclass cross-reference establish service scope, input and output ownership and fee basis. This PCR adds the closed-lot restrictions. |
| ilcd-2010 | handbook | [European Commission JRC, ILCD Handbook, General guide for Life Cycle Assessment, Detailed guidance, March 2010, §§7.4.2.6, 7.4.2.9–11, 7.9.2–3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), retrieved 2026-11-20 | Reference amount, scaling, protected review, quality control, subdivision and causal attribution. The lot ledger, conditional rows and closure equations are PCR choices. |
| nist-811 | official_guidance | [NIST, Guide to the SI, SP 811, Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), retrieved 2026-12-03 | Unit conversion only. |
