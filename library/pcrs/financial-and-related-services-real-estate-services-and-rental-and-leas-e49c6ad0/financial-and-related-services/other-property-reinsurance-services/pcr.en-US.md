---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-reinsurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Proportional facultative reinsurance for industrial fixed-property physical damage

## 1. Scope and Applicability

This PCR covers one reconciled period of attached risk protection under a separately identified subscribed interest in proportional facultative reinsurance. A reinsurer accepts from a direct insurer a stated share of first-party physical loss or damage risk for industrial fixed property under an individually placed contract. Identify the actual assuming principal and one cedent, the signed interest and independently attributable fixed-property component, and the exact period observed. This is a narrower part of CPC 3.0 subclass 71434, other property reinsurance services. The original policy issued to the insured is direct property insurance in the 71334 context. Exclude motor, marine, aviation, other transport and freight reinsurance, third-party liability reinsurance under 71435, and distinct non-life lines such as legal expense cover within the residual 71439 scope. [Sources `unsd-cpc3-property-reinsurance`, `ukhl-lexington-placement`, `ukhl-lexington-scope`]

In the Lexington case, the direct insurer issued difference-in-conditions cover for physical loss or damage to industrial property. The High Court records that Sentry Underwriting Agencies Ltd subscribed a contributing facultative line on 1 June 1977 and that the reinsurance incepted on 1 July 1977 for a three-year period ending on 1 July 1980. It identifies Wasa International Insurance Company Limited as successor in title to one interest and states that AGF Insurance Limited accepted successor status for a different interest for the litigation. These are the successor roles in one original subscription. The House of Lords reproduces the slip and separately describes broader interests in it and separately issued liability cover. Apply this PCR only to a demonstrably separable industrial fixed-property physical damage interest. [Sources `ewhc-lexington-subscription`, `ukhl-lexington-placement`]

The House of Lords reports an actual settlement paid by Lexington under the direct insurance. It allowed the reinsurers' appeals on the disputed extension beyond the reinsurance period. The direct settlement does not establish a reinsurance payment on the disputed amount or show that the original period's premium was reconciled. The slip wording reproduced by the court documents the historical risk protection. Actual contract linkage, reporting close and claim status for a modeled interval come from the participant records. [Sources `ukhl-lexington-placement`, `ukhl-lexington-scope`]

Exclude treaty business, retrocession, business interruption and inseparable mixed contracts, brokerage sold without assumption of risk, and the insured property's manufacture, operation, loss, repair or remediation. Include processing of a claim only to the extent documented as attributable to the scoped line and interval. Actual indemnity is unnecessary to count a delivered interval. [Sources `unsd-cpc3-property-reinsurance`, `ukhl-lexington-placement`, `ukhl-lexington-scope`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-reinsurance-services |
| classification_refs | CPC 3.0 71434, narrower |
| covered_products | One verified and reconciled interval of proportional facultative risk protection for industrial fixed-property physical loss or damage under a distinct subscribed interest |
| excluded_products | Direct insurance, transport-related protection, third-party liability, business interruption, treaty or retrocession, broker-only or legal expense services and the insured property's lifecycle |
| representative_product | A distinct subscribed property damage interest with evidenced attachment, completed interval administration and matched cession and assumption close |
| production_route | Review the specific placement → accept and attach the share → administer defined protection → reconcile interval and attached claim status → document cutoff and any evidenced later claim cessation |
| market_state | Delivered and reconciled risk protection over a stated interval with disclosed qualifying claim and runoff status |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide and reconcile one evidenced period of attached proportional facultative reinsurance for physical damage to industrial fixed property |
| How much | One eligible coverage interval per unique cedent, assuming principal, subscribed interest and nonoverlapping period key |
| How well | Match the signed property scope, attached share, effective dates, period records and cutoff to cedent acceptance and the reinsurer's reconciled close. Verify any matched claims and disclose incomplete runoff separately. |
| How long or cycle | Include attributable placement activity, attached protection for the observed interval and initial close. Declare coverage dates and time zone separately from the operational close and claim observation cutoff. Report later qualifying claim service and actual cessation separately when evidenced. |
| reference_flow_link | `reconciled_property_cover` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled interval of proportional facultative industrial property damage reinsurance |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous cession and subscribed interest key; cedent and assuming principal roles; delegated and successor roles when relevant; fixed-property scope and separability; attached share and effective period; observed interval and initial close; claim observation cutoff and status; closure evidence and inventory coverage; operating regions and supplier boundaries |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- |
| `count_property_interval` | reconciled_property_cover | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_cover to count an eligible nonoverlapping interval once per unique subscribed interest. If the study uses subperiods, require documented nonoverlapping reporting boundaries and assign shared placement work only once across the covered subperiods. Duplicate records, endorsements, claim files, cash entries and later runoff do not produce additional units. A closed interval with verified zero claims may count. Unattached, unverified or unreconciled cover does not count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A defined first-party industrial fixed-property risk submitted for an identifiable facultative share |
| starting_condition_role | foreground_start |
| product_classification_scope | Delivered proportional facultative property exposure protection and attributable administration for a subscribed interest and reconciled interval |
| recursive_input_rule | Treat the original direct policy and original property scope as documentary inputs. Include only the incremental cession, underwriting and administration work for this interval. Link separately supplied work once. Exclude other original policies, onward cessions and the assets or losses themselves. |
| upstream_dataset_requirement | Match actual supply, device manufacture, hosted workspace, outsourced documentary review and any further material resource by technology, unit, location, time and upstream scope. Identify supplier coverage and overlap. |
| disclosure | Declare the observed exposure, signed interest and any transfer or change, cutoff and closure basis, provider and cedent roles, selection and runoff status of linked claims, activity and supplier coverage, exclusions and uncertainty. Preserve contract and claim confidentiality. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_placement` | property_facultative_cover | Include attributable intake and quote work, risk screening and placement, agreed signing, attachment and booking. Include incremental cedent and delegated work for this placement. Separate contractually distinct subscribed interests and the fixed-property share from ancillary coverage using actual records. Exclude direct customer acquisition, underlying insurance production and placement work for other contracts except a documented shared share. | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ghgp-product-standard` |
| `boundary_active_cover` | property_facultative_cover | Include actual in-force administration and recorded changes of attachment, shares and exposure. End the core coverage inventory at the documented initial reporting close for the observed interval. Require matching contract, cession and assumption records. Unresolved closure differences or an inseparable material bundle preclude claiming a completed interval. | `ukhl-lexington-placement` `ukhl-lexington-scope` `ghgp-product-standard` |
| `boundary_claim_work` | property_facultative_cover | Distinguish routine line administration and initial notice screening from subsequent handling of claims traceably assigned to the covered line and interval. Include only attributable claim work through the declared observation cutoff. Record unresolved status, separately measured later work and whether actual file cessation is evidenced. Absence of a payout does not prove absence of claim work, and period expiry does not establish final claim closure. Exclude unrelated disputes, other periods' work, direct insured-party loss work and physical remediation or reinstatement. | `ukhl-lexington-placement` `ukhl-lexington-scope` `ghgp-product-standard` |
| `boundary_physical_resources` | property_facultative_cover | Screen actual offices, electricity, devices, ICT, external review, transport, consumables and direct releases across the parties performing included work. Add each further materially attributable resource, waste or emission as a separate exchange. Premium, commissions, reserves, coverage amounts and claim payments serve as documentary context and are excluded from physical quantities and allocation drivers. | `itu-ict-lca-2024` `ghgp-product-standard` `ukhl-lexington-placement` |

## 6. Process Inventory Structure

Record placement and attachment, in-force administration and interval close, and qualifying claim handling as distinct stages of one coverage service. Attribute each actor's incremental work and check overlap between cedent, broker, reinsurer and suppliers. Identify physical resources from the study's own time and technology, including any paper, manual filing, transport, storage, waste and device or supplier services. Use the flow cards below only when their stated activities and units apply. A no-claim interval has no matched claim handling, but retains its attributable coverage and administration work.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| property_facultative_cover | Provide and reconcile proportional facultative property cover | required | Document attached fixed-property protection for an identified signed interest and complete the observed interval close with evidenced claim status | foreground_production | per declared reference flow |

### Process: Provide and reconcile proportional facultative property cover (`property_facultative_cover`)

#### Inputs

##### Product flows

###### Electricity for covered work (`property_reinsurance_electricity`)

Use for actual grid electricity attributable to the coverage or claim stages at apportioned work sites or self-operated systems. Reconcile nested sites and supplied components and record distinct supplies separately.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`property_reinsurance_laptop`)

Use for laptops actually used in attributable work when manufacturing is outside linked inventories. Match actual device and manufacture coverage. Count operating electricity separately through its actual supply once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable manufacturing share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted reinsurance workspace (`property_reinsurance_hosting`)

Use for actual external hosted case or contract work when a matched supplier inventory measures workspace-months under the relevant scope. Identify components already covered and list material uncovered storage, compute and transport separately.

- Selected flow: Hosted reinsurance workspace service
- Flow property / unit: Workspace service time / workspace-month
- Amount rule: Attributable workspace service time from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Outsourced documentary claim review (`property_reinsurance_file_review`)

Use when an external provider performs evidenced documentary review of a claim assigned to this reinsurance scope and a matched supplier inventory uses reviewer-hours. Exclude underlying physical inspection, repair and unrelated litigation. Where the provider reports individual resources, model the matched physical exchanges and remove overlap with the purchased service.

- Selected flow: Documentary reinsurance claim review service
- Flow property / unit: Reviewer service time / reviewer-hour
- Amount rule: Attributable verified review time from cp_file_review.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_file_review`
- Sources: `ukhl-lexington-scope` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Reconciled property risk protection interval (`reconciled_property_cover`)

Require the subscribed interest, actual attachment and verified period close for the same separable physical damage risk scope. Record in-scope claim work and cutoff separately. A matched loss payment, notice or file is unnecessary where documented records confirm zero qualifying claims.

- Selected flow: Reconciled interval of proportional facultative industrial property damage reinsurance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cover`
- Sources: `ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_lines_and_stages` | property_facultative_cover | Subdivide work by actor, contract interest, coverage window and stage to distinguish placement, ordinary administration and linked claim handling. Allocate shared work only where actual records identify the served interests and periods. A verified later claim handling stage is linked to the same output. Exclude work for direct insurance, other insured interests and onward cessions. | `ghgp-product-standard` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `allocate_physical_resources` | property_facultative_cover | Use direct quantities first. Allocate shared resources with the documented physical relationship in the same site, system or supplier interval, such as matched occupied workstation time or provider workload. Verify driver totals and nested coverage. A signed risk share, insured value, estimated loss, commission or premium does not describe physical resource use. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cover | property_facultative_cover | reconciled_property_cover | Restricted signed placement and period administration, reconciliation and claim-status records | join key, cedent and assuming principal, signing and attachment dates, distinct signed share and property scope, original document linkage, endorsements, coverage and actual observed dates, reconciled statements and status, matched notices and decisions, cutoff and actual cessation evidence if relevant | Match the signed subscription, actual attachment, the property component and reconciled cedent and assuming records for the same interval. Check changes and reconcile assigned claims to the agreed coverage scope from documented outcomes. Document no qualifying claim where confirmed, unresolved scope separately and actual closure only where evidenced. | Item(s) | each assigned coverage interval, recorded change and linked claim status | attributable placement through period close and disclosed claim cutoff | assuming party, cedent and actual attributable delegated work | per declared reference flow | restricted evidence of actual cover, scope, reconciled close and transparent cutoff status |
| cp_electricity | property_facultative_cover | property_reinsurance_electricity | Site and equipment meter records and activity logs | site, supply and interval, metered energy or measured power by operating state and logged duration, stage, covered activities, shared totals and supplier coverage | Match electricity and measured state times to actual work by location and stage. Reconcile premises and equipment meters and apply an evidenced driver to uncovered shared supply. | kWh | per metered or recorded activity interval | work through period close and separately reported claim activity | offices and actual self-operated systems of included parties | per declared reference flow | metering or measured-state records and time and boundary reconciliation |
| cp_laptop | property_facultative_cover | property_reinsurance_laptop | Asset and use records with manufacturing inventory | actual model, work site and stage, measured or logged use, substantiated total lifetime-use basis and manufacture coverage | Match actual device use to manufacture-only inventory and calculate its documented lifetime share. Model other endpoint types separately. | Item(s) | each device and work interval | covered activity within declared cutoffs | participating work sites | per declared reference flow | device match, use and lifetime evidence and supplier scope |
| cp_hosting | property_facultative_cover | property_reinsurance_hosting | Hosted-workspace inventory and service telemetry | actual system, hosting geography, interval and reference unit, attributable workload and total, electricity, equipment, storage and network coverage | Match actual service use by component and stage to provider inventory and documented workload. Deduplicate any components already supplied elsewhere. | workspace-month | each supplier interval | covered digital use through applicable cutoffs | actual hosted system and provider region | per declared reference flow | verified units, activity shares and provider coverage |
| cp_file_review | property_facultative_cover | property_reinsurance_file_review | Review engagement, supplier activity and matching upstream inventory | pseudonymous matched file and stage, covered task, actual reviewer time, geography, supplier inventory, included components and overlap | Match actual documented reviewer-hours to the qualifying reinsurance file and external service boundary. Reconcile already supplied device, office, digital and support coverage and exclude other advisory or incident work. | reviewer-hour | each completed stage or recorded supplier interval | documented qualifying activity through claim cutoff | external provider location and declared review scope | per declared reference flow | restricted task and time records and matched supplier coverage |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `reconcile_interval` | reconciled_property_cover | Count one eligible key if accepted, attached and reconciled for the same risk scope and observed period. Check amendments and overlap before counting. Track qualifying claim work and its actual cutoff or cessation against the same key. Require evidence of the stated claim status and keep unresolved claim work separate. | cp_cover | accepted protection interval count in Item(s) | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `attribute_activity` | property_reinsurance_electricity, property_reinsurance_laptop, property_reinsurance_hosting, property_reinsurance_file_review | Sum directly attributable work and nonoverlapping shared quantities multiplied by matched covered driver use divided by the positive reconciled driver total. Use a lifetime basis for equipment manufacture and matched provider scope for purchased services. Preserve separate stage results for core coverage work and qualifying claim work. | cp_electricity, cp_laptop, cp_hosting, cp_file_review and driver records | attributable quantity by exchange and stage | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_intervals` | all inventory rows | For one accepted interval use its attributed quantity by exchange. For a declared comparable cohort sum matching nonoverlapping quantities and divide each exchange total by the positive count of eligible intervals. Use consistent maturity boundaries or disclose actual claim work separately against the same output denominator. | cp_cover, attributed quantities and interval comparability evidence | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope_and_close` | reconciled_property_cover | Verify assuming principal, original cession, subscribed share, dates, scope, period reconciliation and linked claim status. Independently verify any transfer or distinction between original and successor roles. Use authoritative restricted records without publishing policyholder, private amount or incident details. | cp_cover, signed and attached records and reconciled statements |
| `quality_actual_work` | all inventory rows | Match material work, actual technology, site, unit, time and supplier coverage. Record supported absence, justified exclusion and unknown values separately. Keep out-of-scope and unresolved claim handling out of the qualifying claim stage. | task and meter evidence, supplied inventories and covered claim file status |
| `quality_comparability` | property_facultative_cover | Compare like property scope, elapsed cover, workload, participants and supplied components. Report actual claim observation and maturity status and avoid treating dormant or open claims as zero without evidence. | reconciled placement and close records, actual cutoff and operating metadata |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | property_facultative_cover | Require actual cession and assumption of an identifiable proportional facultative risk for separable first-party industrial fixed-property damage. Reject direct insurance, transport protection, third-party liability, treaty and unseparated mixed placements under this method. | `unsd-cpc3-property-reinsurance` `ewhc-lexington-subscription` `ukhl-lexington-placement` |
| `validate_delivery` | reconciled_property_cover | Require exactly 1 Item(s) and a nonoverlapping interval with verified attachment, observed protection and reconciled close. Reject a quote, unsigned or unattached cover, duplicate cession or a claim payment alone as evidence of delivery. Validate scope, actual status and cutoff of any included claim work and disclose unverified cessation. | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `validate_inventory` | all inventory rows | Verify attributable resource use and units by stage and actor, with matching supplier scope and transparent allocation. Reject duplicate resources or monetary quantities as physical flows. Document material gaps and distinguish them from proven absence. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Proportional facultative fixed-property reinsurance service inventory for one reconciled coverage interval |
| downstream_use | background_dataset |
| allowed_use | Model a comparable delivered industrial fixed-property facultative interest with matched interval and claim observation scope |
| excluded_use | Direct insurance or other reinsurance lines, policyholder assets and operations, repair and remediation impacts, legal or claim advice and premium or loss pricing |
| required_metadata | Reference qualifiers, covered share and nonoverlapping period evidence, control dates and reconciliation, roles and supplier boundaries, claim scope and maturity disclosure, physical allocation |
| required_quality_disclosure | Limits of closure, historic and actual coverage matching, omitted activities, physical quantities, provider overlap and comparability |
| update_trigger | Change in scope of risk, participating assumed interest or period, operating and delegated work, actual claims maturity or physical coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-property-reinsurance | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, direct property subclass 71334 p. 386 and reinsurance subclasses 71431–71435 and 71439 p. 388. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388 | Other property reinsurance and boundaries against the direct, transport, general liability and residual services. |
| ewhc-lexington-subscription | literature | Wasa International Insurance Company Ltd v Lexington Insurance Co [2007] EWHC 896 (Comm), paras. 1–2 and 6–10. https://www.bailii.org/ew/cases/EWHC/Comm/2007/896.html | Actual contributing facultative placement, incepted period, Sentry subscription and distinct successor interests. Applied as factual placement evidence. |
| ukhl-lexington-placement | literature | Lexington Insurance Company v AGF Insurance Limited and Wasa International Insurance Company Limited [2009] UKHL 40, paras. 9 and 12–24. https://publications.parliament.uk/pa/ld200809/ldjudgmt/jd090730/lexing-1.htm | Actual DIC property placement for the stated term, underlying settlement, facultative slip scope, separate liability policies and decision to allow appeals. No proof of an attributed later reinsurance payment. |
| ukhl-lexington-scope | literature | Lexington Insurance Company v AGF Insurance Limited and Wasa International Insurance Company Limited [2009] UKHL 40, paras. 29–39, especially 32–38. https://publications.parliament.uk/pa/ld200809/ldjudgmt/jd090730/lexing-2.htm | Different coverage terms and periods, different underlying settlement and reinsurance treatment, and limits of the available policy documentation and premium close. No operating resource inventory. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, foreground systems, primary activity data, subdivision and allocation using physical relationships. No case-specific quantities. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Equipment, operational power, shared digital infrastructure and supplier boundaries. No assumed historical technology or quantities. |
