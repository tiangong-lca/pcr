---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-treatment-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Stabilization treatment of hazardous inorganic metal-bearing industrial filter cake

## 1. Scope and Applicability

Use this PCR for retrospective life cycle inventory of a separately paid or separately accountable commercial stabilization service at one facility, covering one declared grade of already classified hazardous inorganic metal-bearing manufacturing filter cake in one declared physical state. The site may describe the filter cake as industrial sludge. Other sludge forms, materially different feed profiles, moisture states and treatment routes are separate scopes. Require a work order, contract line or auditable paid-scope allocation, actual attribution to the treatment stage, and a traceable first signed release of a conforming solid residual from that stage to a separately accounted authorized disposal stage. The stages may be at the same facility. Record the operator, paying party, actual custody and title at intake and release, applicable waste determination, and responsibility for the subsequent waste. The supplied product is a service. Its incoming feed and outgoing residual are physical waste transfers.

The UNSD notes cover treatment to reduce, eliminate or transform hazardous waste, potentially resulting in a disposable residual or recovered material. The declared route is one narrower instance. Separately classified collection, temporary storage, consolidation, transfer, final disposal and site remediation fall outside this service. This scope also excludes recovery-oriented treatment, other hazardous waste treatments, biological treatment and all biogenic, infectious and radioactive waste streams (`unsd-cpc-30-notes`).

The December 2025 US EPA notice describes existing commercial treatment and distinct verification and landfill stages at Grassy Mountain in its proposed decision on a no-migration variance petition. In the final decision published on June 23, 2026, EPA conditionally granted Clean Harbors the variance to temporarily stage four specified groups of treated hazardous waste in piles within Grassy Mountain's Landfill Cell 8, permitted under Subtitle C of the Resource Conservation and Recovery Act, while awaiting verification of compliance with the land disposal restrictions. Use the final decision only to distinguish that site's temporary staging and verification from final landfill disposal. Establish the modeled job's eligibility and release from the applicable site authorization and actual job records. The Clean Harbors FY2025 filing distinguishes fees for commercial waste services and recognition at treatment completion or final disposition. It supplies neither a treatment-only invoice for the modeled grade nor an attributable inventory. No waste code, permission, mix, operating condition or qualification criterion is prescribed by this PCR (`epa-grassy-proposal-2025`, `epa-grassy-final-2026`, `clean-harbors-fy2025`).

The Grassy Mountain proposal identifies possible reagents across four waste groups. EPA bench tests on metal-finishing filter cake also document Portland cement and other binder options, with results that vary by waste and binder. Establish the stabilization route and materials for the modeled grade from the site's actual treatment records (`epa-grassy-proposal-2025`, `epa-metal-finishing-wastes-1990`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-treatment-services |
| classification_refs | See the single narrower hazardous waste treatment reference in the manifest and the canonical mapping for accepted decisions. |
| covered_products | Separately paid or accountable stabilization treatment of one previously classified hazardous inorganic metal-bearing industrial filter-cake grade through first verified conforming solid residual release |
| excluded_products | Collection and transport, stand-alone storage, preparation and transfer, final disposal, remediation, material recovery, biological or radioactive waste services, and treatment of other feed grades and routes |
| representative_product | Completed stabilization treatment service measured on the verified original net intake mass of eligible feed associated with first release |
| production_route | Documented treatment acceptance, recorded attributable stabilization service and verification, and signed first release to a separate disposal stage |
| market_state | Evidence of separately paid or auditable accountable treatment within a paid order, delivered for a closed matched cohort |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed stabilization treatment service through first release of conforming solid residual from the treatment stage |
| How much | 1 kg of original net accepted qualifying feed traced to first signed release within one closed matched cohort, on its measured as-accepted moisture basis |
| How well | The documented applicable site criteria and signed conformity decision agree with the residual identity and completion record. Waste title, custody or internal stage accountability, and actual first onward fate are declared separately. |
| How long or cycle | From acceptance into the declared treatment scope through first verified release, with stage-specific resources for holds, repeats and qualification included and the cohort reconciled through closure |
| reference_flow_link | `completed_treatment_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Verified completed stabilization treatment service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and jurisdiction, operator and paying party, auditable paid treatment scope, authorization and waste determination references, one feed grade and physical and moisture state, documented stabilization route and materials, cohort IDs and dates, original net scale and tare records, split and rework lineage, applicable qualification and signed first release records, residual physical state and actual fate, custody and title or internal stage accountability, meter and exception coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `original_net_feed` | reference product and accepted feed | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the attributable portion of measured net as-accepted feed mass. Verify matching gross and tare, configuration, instrument and time, and exclude transport packaging from feed. Convert documented metric tonnes by 1,000 and resolve any ambiguous mass unit from the original record. A shared load requires a weighed or independently reconciled eligible portion. |
| `separate_mass_states` | intake, residuals and stock | Mass | kg | Keep the original moisture state and each measured waste output state explicit. Compare wet or dry quantities only after substantiated conversion using moisture measured for the relevant material portion and state. Record dry-basis values separately and keep the reference on original net intake mass. Added material, water, residual mass, invoice mass and generic yields cannot replace the reference. |
| `observed_release_basis` | elementary exchange and conformity records | Mass | kg | Use observed emission mass or independently substantiated release mass with quantity basis, pathway, medium and period. Retain assay, concentration, qualification result and detection limits on their own bases. Neither a qualification result nor a mass-ledger discrepancy establishes an elementary exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified already-classified feed grade in the declared as-accepted physical and moisture state, weighed and accepted into an accountable treatment stage. |
| starting_condition_role | Accepted feed is a physical waste input. Generation of the waste, collection and inbound haul are outside the treatment gate. |
| product_classification_scope | Treatment from accountable acceptance through the measured and signed first conformity release of solid residual, including attributable verification, exceptions and support. |
| recursive_input_rule | Maintain parent and child IDs through splits, internal shares, repeats and holds. Include contracted parts of the same treatment once using the matching purchased service or disaggregated contractor resources. Internal movements do not create new treatment service quantities. |
| upstream_dataset_requirement | Link actual purchased utilities, materials and contracted services to compatible supply profiles by identity, form, quantity basis, geography and period. Include upstream stabilization-material supply through delivery, counting transport once. Record collection and inbound transport of the hazardous filter cake and downstream disposal as separate stages if the wider study includes them. |
| disclosure | Declare gates, date range, authorities, payer, classification basis, custody and title or internal accountabilities, same-grade cohort and resource coverage, conformity decision and actual fate evidence, and open data gaps. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_distinct_service` | treatment scope | Require a documented paid and attributable treatment deliverable and actual completed treatment for the accepted grade at the modeled site. Eligibility comes from that site's historical applicable authority, waste determination and scope records. Separate bundled paid stages and confine resource attribution to observed treatment activity. | unsd-cpc-30-notes, epa-grassy-proposal-2025, clean-harbors-fy2025 |
| `first_release_cutoff` | treatment endpoint | Count the first signed conformity release of an identified solid residual to a separate disposal stage. Use stage handoff or internal transfer records to verify the endpoint and identify the authorized receiving party or disposal stage. Include only treatment-attributable verification, repeats, controls and hold resources through this point. Exclude stand-alone storage, collection and transport, land placement, disposal and aftercare, remediation and recovery. | unsd-cpc-30-notes, epa-grassy-proposal-2025, epa-grassy-final-2026 |
| `track_unreleased_partitions` | exceptions and closure | Track intake refusals outside the accepted cohort. Follow accepted partitions through repeats, unresolved holds, nonqualifying outlets and first passing release. Close the cohort only after every accepted partition has a supported fate, including a separate verified nonqualifying disposition where applicable. Keep open cohorts separate and preserve resources for all attributable attempts in each closed cohort. | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `stabilization_material_supply` | stabilization materials and upstream supply | Match manufactured reagents to their actual grade and form, production and delivery. For cement kiln dust supplied as a product, use a kiln-dust profile with documented origin, allocation and supply activities. For kiln dust received as waste for authorized use as a reagent, record the separate waste crossing and use the declared waste handoff and allocation convention. Include applicable preparation, handling and delivery once. Keep kiln dust and Portland cement supply distinct. Document any allocation or cutoff for kiln dust. A missing supply profile is a gap. | epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010 |
| `separate_waste_transfers` | residual and environmental fate | Record physical waste crossings separately by stream, first receiver or accountable internal stage, accepted custody and measured mass state. Record only observed attributable environmental releases as elementary exchanges. A planned or booked outlet does not establish completed onward handling. | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| stabilization_service | Stabilization treatment and first conformity release | required | Distinct paid scope and completed treatment with matched eligible intake partitions and verified solid residual release | foreground | completed_treatment_service |

Account for the actual treatment, associated controls and qualification activities in this process. Add each observed attributable purchased material, separate energy carrier, ancillary waste and release as its own identified exchange, with evidence and a matching unit. Significant unobserved exchanges remain gaps. An observed absence requires retained scope evidence. Public examples provide no representative resource use, residual yield or release range for this scope.

Include each stabilization material used, including additions during rework, as a separate exchange for its actual supplied form and material status. Use the conditional cards below where supported by `cp_reagent_lots` and derive each numerator with `net_stabilization_material`. Add a separate identified exchange for each other documented reagent. Account for a purchased formulation on its as-supplied basis and for site-prepared mixtures through their separately recorded boundary inputs.

### Process: Stabilization treatment and first conformity release (`stabilization_service`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`treatment_grid_electricity`)

Use matched site electricity records and direct or documented shared-meter attribution to the treatment cohort.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered kWh divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-ilcd-inventory-2010

###### Purchased process water (`treatment_process_water`)

Include measured use of the declared process water supply, including water added on site during initial treatment or rework. Separate other water supplies where recorded. Water already included in a purchased reagent formulation is accounted for in that formulation.

- Selected flow: Purchased process water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured m3 divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Cement kiln dust supplied as a product (`stabilization_cement_kiln_dust`)

Use when supplier and batch records show cement kiln dust supplied as a product and used as a stabilizing material.

- Selected flow: Cement kiln dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied cement kiln dust kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010

###### Portland cement (`stabilization_portland_cement`)

Use when batch records show Portland cement used as a binder. Match the documented supplier and cement grade.

- Selected flow: Portland cement
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied Portland cement kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-metal-finishing-wastes-1990, jrc-ilcd-inventory-2010

###### Ferrous sulfate (`stabilization_ferrous_sulfate`)

Use when batch records show ferrous sulfate used within the stabilization stage. Record the actual hydrate or solution grade and any documented concentration.

- Selected flow: Ferrous sulfate
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied ferrous sulfate reagent kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Calcium polysulfide (`stabilization_calcium_polysulfide`)

Use when batch records show calcium polysulfide used within the stabilization stage. Record the supplied grade and any documented concentration.

- Selected flow: Calcium polysulfide
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied calcium polysulfide reagent kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Sodium hypochlorite (`stabilization_sodium_hypochlorite`)

Use when batch records show sodium hypochlorite used within the stabilization stage. Record the supplied grade and any documented concentration.

- Selected flow: Sodium hypochlorite
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied sodium hypochlorite reagent kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Purchased residual conformity testing (`residual_conformity_testing`)

Where the operator buys a defined residual conformity testing service, attribute evidenced delivered laboratory jobs. Account for in-house resources separately where no purchased service is modeled.

- Selected flow: Purchased residual conformity testing service
- Flow property / unit: Number of items / item
- Amount rule: Attributable delivered laboratory jobs divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

##### Waste flows

###### Accepted feed (`accepted_filter_cake`)

Record the original weighed net intake mass of the single declared grade of hazardous inorganic metal-bearing filter cake. Feed in the closed cohort includes ultimately nonqualifying portions where treatment resources are attributable.

- Selected flow: Declared grade of hazardous inorganic metal-bearing industrial filter cake
- Flow property / unit: Mass / kg
- Amount rule: Original net accepted feed kg for the cohort divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Cement kiln dust received as waste (`stabilization_waste_cement_kiln_dust`)

Use for kiln dust documented as waste at handoff and authorized for use as a stabilizing material. Each lot follows its documented status at crossing. Keep this material separate from the original accepted filter cake and trace it through `cp_reagent_lots`.

- Selected flow: Waste cement kiln dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-received waste cement kiln dust kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010

#### Outputs

##### Product flows

###### Completed treatment service (`completed_treatment_service`)

One completed service per reference amount is supported by the original feed mass for uniquely matched first releases. Account for the released material in a separate waste exchange.

- Selected flow: Verified completed stabilization treatment service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc-30-notes, epa-grassy-proposal-2025

##### Waste flows

###### Conforming solid residual (`released_solid_residual`)

Record measured net residual mass at first signed release to the separate disposal stage, identifying its actual physical and moisture state.

- Selected flow: Released conforming solid treatment residual from the declared feed grade
- Flow property / unit: Mass / kg
- Amount rule: Net released residual kg divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### Nonqualifying solid residual (`nonqualifying_solid_residual`)

Where separately sent to an independently documented waste outlet, record measured net mass and observed fate of the nonqualifying solid residual. An internal repeat is tracked in the ledger and has no outbound crossing.

- Selected flow: Nonqualifying solid treatment residual from the declared feed grade
- Flow property / unit: Mass / kg
- Amount rule: Net nonqualifying residual kg transferred out of treatment divided by Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

##### Elementary flows

Where site evidence establishes direct releases, represent each identified substance and receiving compartment separately. Start from records of actual releases on the treatment boundary. Keep a separate record for managed wastewater and other transfers to a receiving service. No elementary release follows solely from the feed's hazardous classification or the residual's conformity decision.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `attribute_before_normalizing` | shared treatment, storage or disposal resources | Identify direct treatment quantities and periods first. Use a physically causal, observed meter, equipment-use or activity driver for remaining shared use, with the same complete pool and interval for all activities. Document conservation of the total and sensitivity to any material alternative. If attribution remains unsupported, flag incomplete coverage. Fees evidence the commercial scope and do not stand in for physical activity. | clean-harbors-fy2025, jrc-ilcd-inventory-2010 |
| `retain_failed_burdens` | incomplete attempts and service denominator | Retain in-scope burdens of all attempts for the closed cohort, including failed tests, repeats and any accepted material ultimately sent to a nonqualifying outlet. Assign service quantity only to matched originally accepted feed partitions with first passing release. | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `waste_output_no_credit` | residual and introduction of other products | Keep residuals as waste transfers. Assign no co-product share or avoided-product credit to them. A recovery-oriented service or independently saleable recovered output changes applicability and requires a different model. | unsd-cpc-30-notes, jrc-ilcd-inventory-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These standalone protocols specify minimum site evidence. Unresolved flow identities have no formal exchange-to-protocol link.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_scope | stabilization_service | Commercial scope and waste eligibility | Order, applicable authorization and intake records | Facility, jurisdiction, effective scope dates, applicable waste determination, declared grade and state, payer, order line or supported paid scope split, stage IDs, responsible party | Compare the signed order and billed scope, site scope and accepted waste determination with actual stage records. | record | Each job and scope revision | Time of each accepted job | Declared site and treatment stage | Preserve unique job, grade and stage keys across documents. | Exact document revisions and independent stage-attribution evidence |
| cp_mass_lineage | stabilization_service | Net intake and matched material partitions | Lot, scale, stock and split ledger | Intake ID and timestamp, physical and moisture state, gross and tare or net mass, scale identity, matched mass unit, parent and child IDs, portion basis, movements, opening and closing work in progress | Reconcile dated weigh tickets with inventory events by lot and compare vehicle or container configuration and tare. Preserve traceable original fractions when batches split or merge. Where outcomes diverge after a merge, assign original feed only to supported partitions and hold unmatched shares unresolved. | kg | Each incoming lot and material movement | Intake through cohort closure | Qualifying grade and treatment boundary | Partition the original net mass once per accepted lot and keep all statuses until closure. | Scale verification, paired records, independent mass basis and nonoverlapping partitions |
| cp_release_fate | stabilization_service | Qualification and waste handoff | Signed completion, release and waste records | Accepted feed and residual lot links, qualification record and result, applicable criteria reference, date and verifier, first release ID, residual net mass and moisture state, repeated or failed event IDs, outlet and custody | Join actual treatment activity to site conformity evidence and signed release or nonqualifying disposition. Confirm observed custody or internal account transfer to the first receiver. | kg and record | Each treatment attempt, decision and handoff | First attributable activity through closure | Treatment endpoint and first separately accounted destination | Count one passing release per qualifying feed partition. Reconcile nonqualifying and open paths independently. | Matched conformity decision, weight, release signature, waste record and verified receiver |
| cp_resources | stabilization_service | Attributable resources and laboratory work | Meter, stock, invoice and activity records | Resource identity, supply, native unit, time, meter or stock ID, opening and closing quantity, delivered testing job, stage and driver scope, measured pool and uncertainty | Read metered amounts and documented issued-stock or delivered-service records for the interval. Reconcile shared use against complete pool and observed activity driver. | as recorded by resource | Each matched period and material issue or test | Includes all cohort attempts and qualification events | Treatment stage and relevant shared services | Attribute each quantity to the closed cohort before normalization. Retain observed separate-stage and unresolved shares. | Meter scope, stock consistency, attribution evidence and complete pool totals |
| cp_reagent_lots | stabilization_service | Stabilization material identity and use | Supplier specifications, receiving and stock ledgers, batch issue and return records | Material and supplier or source, grade and form, concentration or moisture where relevant, supply status, reagent lot, date, opening stock, receipts and transfers, issues and unused returns, closing stock, measured additions, loss quantity and location before or after issue, cohort attribution and fate record, original feed and treatment batch IDs, attempt and residual IDs, units and conversion evidence | Match batch addition records to issues and unused returns for each material lot. Link each initial or repeat treatment to original feed partitions and the residual or disposition record. Reconcile stock over each matching interval and retain carryover and discrepancies. For documented losses, trace waste destinations or direct release evidence through cp_environment_fates. | kg as supplied, with recorded source units | Each receipt, issue, return, addition or loss and stock closing | All attributed first and repeat treatments through cohort closure | Treatment boundary and stock pool serving it | Reconcile by material, grade and state, then attribute to the closed cohort once. Identify other-stage and other-cohort shares, external returns and unresolved quantities separately. | Supplier specification or waste handoff, scales or dosing records, signed batch logs, stock checks, matched lineage and documented loss attribution and fate |
| cp_environment_fates | stabilization_service | Other wastes and elementary releases | Release monitoring and residual transfer records | Stream or substance identity, amount and unit, medium or recipient, event and dates, source activity, observation or estimation basis, coverage and uncertainty | Cross-reference site observation records for direct emissions and actual receiver records for transferred waste. Verify service attribution and the receiving pathway. | kg or compatible recorded unit | Each monitored interval or waste crossing | Same interval as the attributed treatment activity | Treatment-stage emissions and first recorded waste destinations | Sum only comparable records within each atomic exchange and participant scope. Keep gaps and observed absence distinguishable. | Monitoring coverage, compatible identity and units, record-linked fate, documented uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_original_intake` | Accepted feed | Derive each original net feed mass from verified scale net or paired gross less tare. Subtract separately weighed packaging only if still included. Convert to kg on the original accepted moisture basis. | cp_mass_lineage, accepted net mass or verified gross and tare records | Net original accepted mass per intake ID in kg | jrc-ilcd-inventory-2010 |
| `qualified_feed_q` | Completed treatment service | Q is the sum of original net intake kg for disjoint accepted portions matched to a unique first signed passing release in the closed cohort. Reconcile all remaining portions to verified final accounting states. Q must be positive. | net_original_intake, cp_mass_lineage, cp_release_fate | Q in kg on original net accepted feed basis | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `net_stabilization_material` | Each stabilization material | Net issues equal material issued to the cohort for initial and repeat treatment minus measured unused returns to stock. Reconcile net issues with actual additions plus documented post-issue losses. The exchange numerator is net issues plus documented pre-issue stock or handling losses attributable to the cohort. Post-issue losses are already included in net issues. Exclude shares supported as belonging to other stages or cohorts. For the matched stock pool reconcile opening stock, receipts and incoming transfers with closing stock, net issues, outbound transfers, supplier returns and pre-issue losses. Count additional reagent in rework once and preserve original feed lineage through internal recirculation. Use recorded as-supplied kg or use a documented density for the actual material form to convert volume. Record unknown loss shares, unknown fates and unexplained differences as gaps. | cp_reagent_lots, cp_mass_lineage, cp_environment_fates | Attributed kg per material, supply status and form | jrc-ilcd-inventory-2010 |
| `inventory_per_kg` | Treatment inventory | Divide each independently attributed cohort exchange total by Q to express the exchange per 1 kg reference flow. Keep each numerator on its recorded exchange basis. The reference product quantity is 1 kg. | qualified_feed_q, net_stabilization_material, cp_resources, cp_release_fate, cp_environment_fates, attributed feed and exchange totals | Exchange quantity per 1 kg reference flow with original numerator unit documented | jrc-ilcd-inventory-2010 |
| `material_closure` | Physical mass and fate ledger | On comparable bases, reconcile original intake, net stabilization materials, separately added water, other material inputs and opening work in progress with recorded waste and direct material exits and closing work in progress. Use a documented density where water volume enters the mass ledger. Record separately each observed change of state, retained material and reconciliation difference. Review differences against instrument and coverage uncertainty. Keep unexplained differences as gaps. | cp_mass_lineage, net_stabilization_material, cp_resources, cp_release_fate, cp_environment_fates | Reconciled physical ledger with explicit unresolved amounts and coverage | jrc-ilcd-inventory-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_paid_and_applicable | Scope and stage identity | Establish the separable paid service, applicable authority and qualifying feed state for the observed job. | Historical order and scope allocation, waste determination, and site scope references |
| dq_unique_release | Functional unit | Reconstruct the complete partition lineage through all repeats and require one verified first release per contributed original feed portion. | Cohort ledger, scale tickets, signed conformity and handoff records, and exception ledger |
| dq_paired_coverage | Resource and material evidence | Match all units, intervals and actual scope to the closed cohort. Disclose open quantities, detection limits, unmeasured significant streams and observed absence separately. | Raw records, balance and meter coverage, uncertainty and gap register |
| dq_reproducible_attribution | Shared quantities | Preserve the direct measured amounts, observed causal weights and conserved shared pool with sensitivity where material. | Meter and stock ledgers, stage-specific driver records and calculation trace |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `reject_wrong_service_boundary` | Applicability | Fail applicability when the paid treatment stage, declared qualifying grade, applicable site authority or actual treatment completion cannot be established, or when the modeled endpoint includes disposal or another excluded service. | unsd-cpc-30-notes, epa-grassy-proposal-2025, clean-harbors-fy2025 |
| `check_reference_and_closure` | Reference and cohort | Require unique intake partitions, comparable units and original mass state, qualified release matches and justified fate closure, and a positive Q. Repeated attempts, rejected material, open stock and residual weight do not increase Q. | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `check_reagent_accounting` | Stabilization materials | Require evidence of the materials used in each treatment batch and reconcile additions, unused returns, losses, stock and repeat-treatment quantities linked to the original feed and residual records. Verify that attributable pre-issue and post-issue losses enter the inventory once and have documented fates. Check each input's form, supply status and upstream profile. Missing material, supply, loss attribution or fate evidence leaves coverage inconclusive. Q stays on original net accepted feed mass matched to first passing release. | epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010 |
| `check_coverage_and_fates` | Exchange coverage and evidence | Check numerator and denominator cohort, treatment-only attribution and resource pool conservation. Require each material waste transfer to have a recorded fate and each elementary release to have an identified compartment and supporting mass. Material unresolved identity, attribution, mass balance or fate gaps leave validation inconclusive. | jrc-ilcd-inventory-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate treatment service inventory on original net accepted qualifying feed kg |
| downstream_use | Site-specific secondary dataset for the treatment component of a disclosed waste management chain |
| allowed_use | Matched declared grade, jurisdiction, documented paid treatment and compatible service endpoint with complete lineage and resource accounting |
| excluded_use | General hazardous treatment proxy, other waste streams or processes, technology selection, determination of waste classification, authorization or proof of disposal, and representation of an entire management chain |
| required_metadata | Site, study dates, paid scope, grade and physical state, intake basis, authority, Q and partition closure, conformity and event IDs, custody or internal accounting and downstream fate scope |
| required_quality_disclosure | Original and residual mass bases, materials used with reconciled amounts and supply boundaries, raw and allocated amounts, rework and exceptions, coverage, uncertainty, significant emissions and transfers, nontransferable quantities and outstanding identities or evidence |
| update_trigger | Change in grade, physical state or regime, scope or endpoint, qualification records, metering, or a material change in resource attribution or fate evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, pp. 513–516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515) | Page 515 establishes the hazardous waste treatment concept, possible residuals and separate disposal. Adjacent entries distinguish collection, preparation, storage and other waste management scope. |
| epa-grassy-proposal-2025 | official_guidance | [US EPA, published proposal for Grassy Mountain, 90 FR 61356, pp. 61358–61359](https://www.govinfo.gov/content/pkg/FR-2025-12-31/pdf/2025-24134.pdf#page=3) | Section IV.A.3 describes candidate treatment reagents across four waste groups. Section IV.A.5 describes verification, repeat treatment and separate landfill disposition. Actual material use for the modeled grade requires site records. |
| epa-metal-finishing-wastes-1990 | literature | [US EPA, Characterization and Treatment of Wastes from Metal-Finishing Operations, EPA/600/2-90/055, November 1990](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RQQ6.TXT) | Section 6, stabilization/solidification testing, pp. 74–79 and Tables 29–35, reports bench tests of alternative binders for metal-finishing waste, including Portland cement in tests on Amerock filter cake. Results are grade-specific case evidence. |
| epa-cement-kiln-dust-1993 | official_guidance | [US EPA, Report to Congress on Cement Kiln Dust, December 1993, Chapter 3, §3.0](https://archive.epa.gov/epawaste/nonhaz/industrial/special/web/pdf/chap-3.pdf#page=2) | Identifies collected kiln dust as a cement production residue and distinguishes sale or transfer for use from on-site management and disposal. Supports distinguishing kiln-dust supply from manufactured Portland cement. |
| epa-grassy-final-2026 | official_guidance | [US EPA, final no-migration variance for Grassy Mountain, June 23, 2026, 91 FR 37319](https://www.govinfo.gov/content/pkg/FR-2026-06-23/pdf/2026-12544.pdf) | Documents the conditional variance for temporary placement of treated hazardous waste in the permitted Cell 8 while awaiting verification of compliance with the land disposal restrictions, before final landfill disposal. The modeled job requires its own authorization, release and inventory evidence. |
| clean-harbors-fy2025 | literature | [Clean Harbors Inc., FY2025 Form 10-K, Note 3, Technical Services](https://www.sec.gov/Archives/edgar/data/822818/000082281826000009/clh-20251231.htm) | Historical corporate disclosure of commercial waste fees, purchase orders or agreements, and revenue recognition at completion, disposition or third-party handoff. The modeled job requires its own evidence of paid treatment attribution. |
| jrc-ilcd-inventory-2010 | handbook | [European Commission JRC, ILCD Handbook general LCA guide, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | LCI boundary, collection, quality and physical attribution principles. |
