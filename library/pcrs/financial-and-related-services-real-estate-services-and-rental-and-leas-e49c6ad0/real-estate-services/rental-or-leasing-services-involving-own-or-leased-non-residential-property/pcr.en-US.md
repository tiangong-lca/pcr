---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-non-residential-property
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Rental or leasing services involving own or leased non-residential property

## 1. Scope and Applicability

This category covers owners or leaseholders granting usable non-residential real-property rights across providers: industrial, office and warehouse buildings; theatres, convention centres and exhibition halls; primarily non-residential mixed-use buildings; agricultural, forestry and similar property; and caravan sites, lock-up garages and other vehicle parking places rented by month or year. Bare-land, shell-and-core, fitted premises and serviced premises remain separate delivery strata. It is not limited to office rental. Classification is scope evidence, not environmental accounting evidence (`un-cpc3-2025`).

Exclude residential-property rental, accommodation/campsite operation, own-account building or land trade, fee/contract property management, appraisal and brokerage, construction sold as its own product, financial leasing and vehicle parking sold as a different short-stay operating service. Purchased management or construction needed to deliver the rental remains an input. Distinguish leasing a theatre from producing its performances, leasing agricultural land from the tenant's crop/forestry production, and leasing a factory from its tenant's manufacturing.

The method below is an authored attributional service-inventory design. GHG Protocol supports function/magnitude/quality/duration and transparent lifecycle/allocation reasoning; RICS supports the built-asset stage and party-responsibility architecture, particularly shell/core versus fit-out. Both sources concern carbon. Neither supplies this PCR's numerical defaults, rental denominator, universal landlord boundary, nor complete all-impact LCA for land. Site-specific land, ecological and non-GHG impact methods and compatible supplier inventories must be selected and disclosed for the study; unresolved relevant coverage prevents a claim of complete LCA.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-non-residential-property |
| classification_refs | CPC 3.0 72112; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | This category covers owners or leaseholders granting usable non-residential real-property rights across providers: industrial, office and warehouse buildings; theatres, convention centres and exhibition halls; primarily non-residential mixed-use buildings; agricultural, forestry and similar property; and caravan sites, lock-up garages and other vehicle parking places rented by month or year. Bare-land, shell-and-core, fitted premises and serviced premises remain separate delivery strata. It is not limited to office rental. Classification is scope evidence, not environmental accounting evidence (`un-cpc3-2025`). |
| excluded_products | Exclude residential-property rental, accommodation/campsite operation, own-account building or land trade, fee/contract property management, appraisal and brokerage, construction sold as its own product, financial leasing and vehicle parking sold as a different short-stay operating service. Purchased management or construction needed to deliver the rental remains an input. Distinguish leasing a theatre from producing its performances, leasing agricultural land from the tenant's crop/forestry production, and leasing a factory from its tenant's manufacturing. |
| representative_product | One declared rentable property unit with measured boundaries and specified access, capacity and condition; not a representative office default. |
| production_route | Own-property letting or head-lease/subletting; disclose bare-land/shell/fitted/serviced route and full responsibility matrix. |
| market_state | Use rights delivered over time; occupied, reserved but unused, vacant, under repair and failed delivery are separately reconciled. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver usable access to one explicitly bounded non-residential property unit for its declared permitted function, capacity and quality under a fixed promised access schedule. |
| How much | One complete qualified property-access service over one declared full 365-elapsed-day reference cycle [r0,r1), with r1-r0=T_ref=31,536,000 s. Expand its full promised schedule S_ref and record A_ref=measure(S_ref)>0 in seconds. One Item(s) is all of that schedule delivered; observed output is the delivered usable-access fraction of A_ref. T_ref defines the cycle, not an extra divisor of Q. Geometry, usable/land area and parking capacity remain fixed qualifiers, not count-equivalent substitutes. |
| How well | Specify permitted use, structural/service condition, utility/fit-out responsibilities, capacity, safety/handover criteria and the complete promised access/closure schedule. Freeze the signed reference schedule before delivery measurement. Agreed closed windows are neither promised access nor failures; they create no delivered-access seconds. An operational closure within promised access is failure even if planned. Do not retroactively relabel failure as scheduled closure. Different schedules, A_ref values, capacities or lasting quality changes form separate strata. Usable reserved access counts even if the tenant does not exercise it. |
| How long or cycle | Use a declared full reference cycle of exactly 365 elapsed 24-hour days, not an assumed calendar year or 30-day month. Record full-cycle endpoints, timezone name/version and explicit resolution of ambiguous/nonexistent local schedule times; expand to actual UTC intervals, including leap-day and daylight-saving effects. Clip delivered access to contract rights and observation window [start,end), but never clip or rebase the full-cycle A_ref denominator. For cross-cycle observations split at reference-cycle boundaries, retain each full schedule/A_ref and deduplicate time. Sum Q only within compatible schedule/geometry/quality strata; changed schedules or A_ref values remain separate. A clipped window with no promised access gives no output; a full cycle with A_ref=0 is an invalid reference. |
| reference_flow_link | rental_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Non-residential property rental service, qualified 365-day unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | property function stratum; unique unit/site and geometry; measured usable/land area and parking capacity where relevant; permitted use and mixed-use split; leaseholder/owner and head-lease chain; bare/shell/fitted/serviced condition; complete reference access/closure schedule with A_ref and quality/fulfilment evidence; utility/maintenance/fit-out/end-of-life party matrix; reference and observation endpoints with timezone/DST resolution; Q and clipping; vacancy/failure treatment; original asset scale and life ledger; supplier reference and included stages; land-use and impact-method scope |

Declare all required qualifiers in dataset metadata, product description, process notes or equivalent fields; missing qualifiers make this reference incomplete. The count property is support identity only.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_output | reference product | Number of items | Item(s) | One Item(s) is complete delivery of one fixed qualified 365-day reference access schedule. For each cycle j let A_ref,j be promised-access seconds in its FULL reference cycle and A_del,j be actually usable promised-access seconds within contract rights and the clipped observation window. Q=sum_j(A_del,j/A_ref,j) only for compatible strata; 0<=A_del,j<=A_ref,j and finite A_ref,j>0. Do not divide Q again by T_ref, observed promised hours or any access fraction. Daily 8 h over 365 days gives A_ref=10,512,000 s; full delivery Q=1, one missed promised 8-hour interval Q=364/365, and all promised access failed Q=0. |
| mu_area | property and capital rows | Area and elapsed time | m2; s | Record usable, gross internal, original whole-asset and land areas as distinct fields with survey definitions. No area-time/count conversion without the same original geometry, access and time basis. A car bay and a hectare are not equivalents. |
| mu_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert metered kWh by 3.6 MJ/kWh once before allocation; the verified electricity identity does not specify grid, voltage, provider or loss factor. |
| mu_stages | all inventory rows | Native exchange quantity | row-specific | Each quantity owns one stage: raw record -> native conversion -> disjoint attribution -> period-native B_i -> b_i=B_i/Q once. Already-attributed inputs bypass another share. Expanded vector I is not native B. Missing Q blocks normalization; Q=0 keeps unnormalized burdens and no service result. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing or newly prepared property at a dated, surveyed starting condition with prior capital postings, land state, utility/repair responsibilities and opening material stocks disclosed. |
| starting_condition_role | Physical inventory cut and responsibility baseline; acquisition price or lease signature is not proof of zero upstream burden. |
| product_classification_scope | This category covers owners or leaseholders granting usable non-residential real-property rights across providers: industrial, office and warehouse buildings; theatres, convention centres and exhibition halls; primarily non-residential mixed-use buildings; agricultural, forestry and similar property; and caravan sites, lock-up garages and other vehicle parking places rented by month or year. Bare-land, shell-and-core, fitted premises and serviced premises remain separate delivery strata. It is not limited to office rental. Classification is scope evidence, not environmental accounting evidence (`un-cpc3-2025`). |
| recursive_input_rule | For subletting use one compatible head-lease service supplier dataset with its actual unit, term, property extent and included stages. Add only the sublessor increment; do not count the head landlord construction/operations a second time. A mismatched upstream rental is not an automatic substitute. |
| upstream_dataset_requirement | Require native supplier reference R_i>0, unit, geography, time, property configuration and stage/component coverage. Use inventory vectors rather than impact scores where an LCI is claimed; identify construction, renewal and treatment ownership. |
| disclosure | The method below is an authored attributional service-inventory design. GHG Protocol supports function/magnitude/quality/duration and transparent lifecycle/allocation reasoning; RICS supports the built-asset stage and party-responsibility architecture, particularly shell/core versus fit-out. Both sources concern carbon. Neither supplies this PCR's numerical defaults, rental denominator, universal landlord boundary, nor complete all-impact LCA for land. Site-specific land, ecological and non-GHG impact methods and compatible supplier inventories must be selected and disclosed for the study; unresolved relevant coverage prevents a claim of complete LCA. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_lifecycle | property provision | Include attributable land/site preparation, actual original building or pavement construction, common infrastructure, promised fit-out, repairs, replacement, operation, rental administration and end-of-life responsibilities. Represent actual capital through compatible stage-resolved asset suppliers or detailed constituent exchanges. Existing/leased property is not burden-free; define inherited/reused capital treatment and sensitivity. No default mass or life. | `ghg-product-2011`; `rics-wlca-2024` |
| sb_party | rental service and tenant interfaces | Use a stage/component/party matrix, not payment alone. Include physical conditions promised by this rental even when subcontracted. Independently purchased tenant machinery, manufacturing, crop growing, timber production, performances and events are separate products. Identify tenant fit-out/energy and common areas by actual lease responsibilities and functional connection; do not absorb every tenant chain. Necessary incremental inspection/handover activity is recorded; general visitor travel is separately justified. | `ghg-product-2011`; `rics-wlca-2024` |
| sb_land | land and external works | For agriculture/forestry and parking strata, survey actual land state, occupation, drainage/access/levelling works, management obligations and any attributable transformation, soil or biomass changes and restoration. Lease title alone is not a land transformation, carbon removal or biological-production inventory. Add specific land/emission cards and applicable primary methods where observed; absence requires evidence. RICS building guidance does not establish those ecological quantities. | `un-cpc3-2025`; `ghg-product-2011`; `rics-wlca-2024` |
| sb_ownership | supplier and foreground interfaces | One owner expands each component and downstream treatment. A whole-asset vector including electricity, concrete, refrigerant or demolition cannot also receive the same rows separately. Use a signed coverage matrix to exclude/replace contained components before integration. Potential recycling/export benefits remain separately reported scenarios, not unearned negative rental burdens. | `ghg-product-2011`; `rics-wlca-2024` |
| sb_time | period and future obligations | Maintain a dated stage ledger. The period result contains allocated consumption of original capital and actual period activities; a prospective responsibility scenario for future renewal/restoration/end-of-life is labelled separately with its own time horizon and supplier reference. A completed-life vector, forecast lifetime vector and measured period quantity are alternative stage representations, not quantities to add for the same event. Reconcile an actual closure against previously modelled obligations without counting both. | `ghg-product-2011`; `rics-wlca-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provision | Property and asset provision | required | All strata; asset-specific cards apply only to present assets | capital and inherited property support | Period-native B_i, final b_i=B_i/Q |
| operation | Rental delivery and upkeep | required | Promises and actual occurrence define each operational card | period operation, management and renewal | Period-native B_i, final b_i=B_i/Q |
| closure | Return, restoration and waste dispatch | conditional | Return, replacement, repair or retirement obligations occur | actual closure and treatment interfaces | Period-native B_i, final b_i=B_i/Q |

Each card is one specific exchange. Conditional cards require occurrence/absence evidence. Add each actual unlisted fuel, refrigerant species, construction/maintenance component, transformation, emission, wastewater or waste stream as a separate card, with its own method, unit, protocol and identity gap. Retain supplier-contained components in a coverage matrix rather than posting them twice. Capital cards represent construction service of one actual original asset, not a generic materials bundle.

### Process: Property and asset provision (`provision`)

#### Inputs

##### Product flows

###### Non-residential building shell-and-core construction (`building_shell`)

Mandatory quantity derivation: Where a building exists: native original-building equivalents from capital_stage and supplier_expand; whole original building scale is retained.

Original collection and normalization context: per reference flow


Where a building exists: native original-building equivalents from capital_stage and supplier_expand; whole original building scale is retained.

- Selected flow: Non-residential building shell-and-core construction
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Asphalt parking pavement construction (`parking_pavement`)

Mandatory quantity derivation: Where asphalt pavement is supplied: capital_stage for the surveyed original pavement asset; no overlap with building/external-works supplier coverage.

Original collection and normalization context: per reference flow


Where asphalt pavement is supplied: capital_stage for the surveyed original pavement asset; no overlap with building/external-works supplier coverage.

- Selected flow: Asphalt parking pavement construction
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Mechanical land levelling service (`land_levelling`)

Mandatory quantity derivation: Where this specific preparation occurs: measured treated area and supplier native reference via native_attribution and supplier_expand; no assumed annual repetition.

Original collection and normalization context: per reference flow


Where this specific preparation occurs: measured treated area and supplier native reference via native_attribution and supplier_expand; no assumed annual repetition.

- Selected flow: Mechanical land levelling service
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Head-lease non-residential property rental service (`head_lease`)

Mandatory quantity derivation: Subletting only: convert actual upstream qualified service interval/geometry to its supplier native units using supplier_expand; replace contained asset/operational rows.

Original collection and normalization context: per reference flow


Subletting only: convert actual upstream qualified service interval/geometry to its supplier native units using supplier_expand; replace contained asset/operational rows.

- Selected flow: Head-lease non-residential property rental service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_head_lease`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

##### Elementary flows

###### Occupation, urban land, sealed surface (`built_land`)

Mandatory quantity derivation: If present and owned by this inventory: surveyed sealed area multiplied by actual elapsed seconds/31,536,000; native_attribution; no duplicate land occupation in suppliers.

Original collection and normalization context: per reference flow


If present and owned by this inventory: surveyed sealed area multiplied by actual elapsed seconds/31,536,000; native_attribution; no duplicate land occupation in suppliers.

- Selected flow: Occupation, urban land, sealed surface
- Flow property / unit: Area-time / m2 year
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Occupation, arable land (`arable_land`)

Mandatory quantity derivation: If actual arable land occupation is assigned to property provision: survey area/time through native_attribution; disclose tenant crop-system interface and eliminate overlap.

Original collection and normalization context: per reference flow


If actual arable land occupation is assigned to property provision: survey area/time through native_attribution; disclose tenant crop-system interface and eliminate overlap.

- Selected flow: Occupation, arable land
- Flow property / unit: Area-time / m2 year
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Occupation, forest land (`forest_land`)

Mandatory quantity derivation: If actual forest occupation is assigned here: survey area/time through native_attribution; no assumed harvesting, sequestration or soil factor.

Original collection and normalization context: per reference flow


If actual forest occupation is assigned here: survey area/time through native_attribution; no assumed harvesting, sequestration or soil factor.

- Selected flow: Occupation, forest land
- Flow property / unit: Area-time / m2 year
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

### Process: Rental delivery and upkeep (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: Metered and attributable electricity through energy_convert, native_attribution and normalize_once; separate tenant process loads and supplier-contained consumption.

Original collection and normalization context: per reference flow


Metered and attributable electricity through energy_convert, native_attribution and normalize_once; separate tenant process loads and supplier-contained consumption.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas, supplied at point of use (`natural_gas`)

Mandatory quantity derivation: Where landlord-controlled fuel use occurs: retain physical consumed/removed fuel separately from fresh upstream B and inherited H. Use fuel_balance, native_attribution and normalize_once; purchases or net receipts alone are not consumption.

Original collection and normalization context: per reference flow


Where landlord-controlled fuel use occurs: retain physical consumed/removed fuel separately from fresh upstream B and inherited H. Use fuel_balance, native_attribution and normalize_once; purchases or net receipts alone are not consumption.

- Selected flow: Natural gas, supplied at point of use
- Flow property / unit: Net calorific value / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_natural_gas)
  - Upper: max(H_natural_gas)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for natural_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat supply (`district_heat`)

Mandatory quantity derivation: Where purchased heat supplies promised conditions: meter thermal energy through native_attribution and normalize_once; do not include supplier boiler fuel again.

Original collection and normalization context: per reference flow


Where purchased heat supplies promised conditions: meter thermal energy through native_attribution and normalize_once; do not include supplier boiler fuel again.

- Selected flow: District hot-water heat supply
- Flow property / unit: Energy / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`tap_water`)

Mandatory quantity derivation: Where used in the rental boundary: meter withdrawals and submeter tenant uses through native_attribution and normalize_once.

Original collection and normalization context: per reference flow


Where used in the rental boundary: meter withdrawals and submeter tenant uses through native_attribution and normalize_once.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Non-residential building cleaning service (`cleaning`)

Mandatory quantity derivation: Where purchased: record actually cleaned area per visit and positive supplier reference via native_attribution and supplier_expand; avoid separate supplier-contained detergents/electricity.

Original collection and normalization context: per reference flow


Where purchased: record actually cleaned area per visit and positive supplier reference via native_attribution and supplier_expand; avoid separate supplier-contained detergents/electricity.

- Selected flow: Non-residential building cleaning service
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning)
  - Upper: max(H_cleaning)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Non-residential property management service (`management`)

Mandatory quantity derivation: Where bought: supplier service with exact property extent and interval via supplier_expand; exclude its contained administrative electricity/equipment from own rows.

Original collection and normalization context: per reference flow


Where bought: supplier service with exact property extent and interval via supplier_expand; exclude its contained administrative electricity/equipment from own rows.

- Selected flow: Non-residential property management service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management)
  - Upper: max(H_management)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for management
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water-based acrylic wall paint (`paint`)

Mandatory quantity derivation: Where own maintenance uses this paint: unposted used plus irreversible damaged child quantity via stock_balance, native_attribution and normalize_once; unused stock is not consumption.

Original collection and normalization context: per reference flow


Where own maintenance uses this paint: unposted used plus irreversible damaged child quantity via stock_balance, native_attribution and normalize_once; unused stock is not consumption.

- Selected flow: Water-based acrylic wall paint
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint)
  - Upper: max(H_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane, refrigerant R134a (`r134a`)

Mandatory quantity derivation: Use refrigerant_balance: new native supply is first use/charge of unposted gas plus evidenced attributable irreversible unposted-stock air loss and non-emitted discard. Carry posted consumed/lost child vectors once as H; never expand them as new manufacture. Closing/returned/transferred unused stock retains origin and posting status. Attribute once, then normalize once.

Original collection and normalization context: per reference flow


For documented R134a service inventories, include unposted first charge and evidenced irreversible unposted cylinder-stock loss/discard under refrigerant_balance, even if no charge occurs in the window. Installed equipment, unused stock, recovered stock and equipment-borne transfers remain distinct.

- Selected flow: 1,1,1,2-Tetrafluoroethane, refrigerant R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

#### Outputs

##### Product flows

###### Non-residential property rental service, qualified 365-day unit (`rental_service`)

Mandatory quantity derivation: 1 Item(s) per reference flow; collected output Q from delivered_quantity.

Original collection and normalization context: per reference flow


1 Item(s) per reference flow; collected output Q from delivered_quantity.

- Selected flow: Non-residential property rental service, qualified 365-day unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_output`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Mandatory quantity derivation: Where own combustion occurs: actual net fossil exhaust via fuel_balance and normalize_once; supplier emissions are not direct emissions here.

Original collection and normalization context: per reference flow


Where own combustion occurs: actual net fossil exhaust via fuel_balance and normalize_once; supplier emissions are not direct emissions here.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: E=air_I+air_U+air_S under refrigerant_balance, with disjoint evidenced losses. Pair and cancel internal transfers; never infer air from unexplained residual or non-emitted discard. Attribute E once and divide by Q once; no supplier expansion of this elementary flow.

Original collection and normalization context: per reference flow


Include evidenced R134a air losses from installed equipment, unused cylinders and recovered stock; non-emitted discard is separate.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

### Process: Return, restoration and waste dispatch (`closure`)

#### Outputs

##### Waste flows

###### Sanitary wastewater (`wastewater`)

Mandatory quantity derivation: Measured dispatch or justified wastewater balance through waste_dispatch, native_attribution and normalize_once; identify one treatment owner. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

Original collection and normalization context: per reference flow


Measured dispatch or justified wastewater balance through waste_dispatch, native_attribution and normalize_once; identify one treatment owner. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

- Selected flow: Sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste concrete from property repairs (`concrete_waste`)

Mandatory quantity derivation: Where generated and dispatched: actual weighed waste_dispatch, native_attribution and normalize_once; asset supplier-contained demolition is excluded. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

Original collection and normalization context: per reference flow


Where generated and dispatched: actual weighed waste_dispatch, native_attribution and normalize_once; asset supplier-contained demolition is excluded. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

- Selected flow: Waste concrete from property repairs
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_waste)
  - Upper: max(H_concrete_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste water-based acrylic paint (`paint_waste`)

Mandatory quantity derivation: Where dispatched: actual weighed waste_dispatch and normalize_once; reconcile unused product returns separately. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

Original collection and normalization context: per reference flow


Where dispatched: actual weighed waste_dispatch and normalize_once; reconcile unused product returns separately. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

- Selected flow: Waste water-based acrylic paint
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint_waste)
  - Upper: max(H_paint_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for external treatment (`recovered_r134a`)

Mandatory quantity derivation: Where externally dispatched: refrigerant_balance and waste_dispatch then normalize_once; distinguish internal recovery and unused product stock. Use the post-Q treatment path in waste_dispatch for owned downstream treatment.

Original collection and normalization context: per reference flow


External reusable R134a recovery only, disjoint from irrecoverable non-emitted r134a_discard and internal recovered-stock transfers.

- Selected flow: Recovered R134a for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_recovery_closure`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a)
  - Upper: max(H_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded R134a, non-emitted (`r134a_discard`)

Mandatory quantity derivation: Measured non-emitted irrecoverable R134a dispatched from I/U/S. Preserve native dispatch B and upstream child posting state; unposted loss/discard receives supply burden once in refrigerant_balance. Dispatch B/Q is a physical waste exchange, not automatically actual treatment. Use refrigerant_disposal for one actual treatment expansion and pending scenario.

Original collection and normalization context: per reference flow


Conditional on actual occurrence; keep source lot, disposition and upstream posting owner distinct.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane for destruction
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_discard)
  - Upper: max(H_r134a_discard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_discard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| al_subdivide | shared property functions | First separate metered areas, components and work orders. Total pool C and mutually disjoint direct amounts D_s must be finite, nonnegative and in the same native exchange unit, with sum D_s<=C. Define C_rem=C-sum D_s. If C_rem=0, set B_s=D_s and bypass division, with no driver required. If C_rem>0, all-beneficiary drivers d_s must be complete, finite, nonnegative and in one compatible causal-driver unit, and sum_all d must be finite and positive; then B_s=D_s+C_rem*d_s/sum_all d. Include other functions, residential portions, failed work, repair and idle capacity. Missing/zero denominator for nonzero residual retains unresolved C_rem and blocks normalized completeness; never fabricate equal shares. Invalid C, D or supplied drivers is an error. Distinct strata retain separate B and Q. | `ghg-product-2011`; `rics-wlca-2024` |
| al_idle | vacancy and incomplete delivery | Vacancy and failed/cancelled preparation consume resources without creating additional rental output. Q follows delivered_quantity: agreed closed windows produce no promised or delivered access; maintenance during them does not by itself reduce A_del. Promised-access failure reduces A_del, including failure of the entire schedule even while the legal contract remains active. Preserve vacancy/repair/failure burdens; do not create output from non-access time. For a disclosed homogeneous rental pool transfer residual to delivered service once using Q_s/sum delivered Q, with separate pre-transfer residual totals. If no positive finite delivered Q exists, retain unnormalized residual and do not divide by zero or claim zero burden. Arrears do not erase usable access actually made available. | `ghg-product-2011` |
| al_capital | original capital and renewal | Allocate each original asset by measured compatible capacity shares and elapsed service consumption, conserving one original burden over its justified life L. Area may be a capital driver only for a justified same-asset relation, not evidence of service equivalence. Track all users/idle states and prior/current phase postings. Separate component replacement vintages and their own lives. Rent, asset value and sales price are not default physical drivers. | `ghg-product-2011`; `rics-wlca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_output | operation | reference output | Lease, survey, availability and handover records | unit_id; function/geometry/quality stratum; full reference-cycle r0/r1; full signed access/closure schedule S_ref; A_ref; timezone name/version; local gap/fold rule; contract rights; observation endpoints; promised-access P; unusable intervals F; usable A_del; schedule revision date; reserved access; cancellations; arrears | Freeze the full signed reference schedule before observing delivery; expand local schedule to UTC with recorded gap/fold rules. Intersect rights/observation and subtract actual unusable promised intervals even without formal contract suspension. Reconcile access/handover and repair logs; do not retroactively change scheduled closure. | s; Item(s) | At each change; close each observation period | Full365-elapsed-day reference cycles plus actual observation/contract endpoints; split cross-cycle observations | Each property and compatible function/geometry/quality/schedule/A_ref stratum | Q=sum A_del,j/A_ref,j; retain full-cycle denominators through clipping; closed-only observed windows produce zero output; A_ref<=0 blocks definition; no extra T_ref division | Signed full schedules/endpoints and frozen A_ref; timezone/gap/fold evidence; timestamped actual usability/failure logs and cross-cycle reconciliation |
| cp_assets | provision | capital and preparation | As-built survey, asset register, construction bill and life ledger | asset_id; original whole size A0; native unit; supplier R; stage coverage; acquisition/start date; prior fractions; L; current fractions; retirement; replacements | Verify complete original asset and supplier inventory; survey allocations; collect engineering life evidence, never use accounting depreciation alone. Mandatory derivation and reconciliation before delivery: capital_stage before normalize_once; keep full original vector scale Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); m2; s | At installation, revision, replacement and period close | Original asset history through observation end | Building, pavement, land works and shared assets | per reference flow | Stage/component ledger and life/remaining-fraction reconciliation |
| cp_land | provision | land interfaces | Cadastral survey, land-state inspection and responsibility records | polygon; actual land cover; area; dates; party/activity owner; occupation; transformation events; soil/biomass evidence; supplier overlaps | Inspect actual site history and cover; separate lease rights from physical land use and identify appropriate primary ecological methods. Mandatory derivation and reconciliation before delivery: Actual area*time and native_attribution; no implied sequestration Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2; s; m2 year | At starting condition and every change | Full occupied interval; transformation event dates | Each non-overlapping land polygon | per reference flow | Map and baseline/change evidence; method and ownership matrix |
| cp_operations | operation | utilities and direct exhaust | Meter/submeter logs, fuel stock, supplier bills and exhaust tests | meter_id; raw readings; interval; kWh; gas quantity/NCV; burned/lost stock; heat; water; shared drivers; all beneficiaries; exhaust/capture fuel child posted/unposted status; original vector and owner; inherited cohort H; stock-account reassignment | Read calibrated meters; reconcile supplier quantities, tenant submeters and idle operation; measure direct combustion or use documented compatible factors. Mandatory derivation and reconciliation before delivery: energy_convert/fuel_balance then native_attribution then normalize_once Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3; kg | Meter interval and billing reconciliation each period | Same clipped observation period | Declared property operation and own administration | per reference flow | Calibration; invoice-meter balance; driver completeness |
| cp_suppliers | operation | purchased services | Supplier scope, activity units and inventory-reference contract | specific service; activity; unit; dates; actual R; V; property extent; stages/components; other owners; exclusions | Obtain supplier native inventory reference and included component list; match service extent and period before expansion. Mandatory derivation and reconciliation before delivery: native_attribution then supplier_expand, normalized once Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | supplier-native unit | Each procurement and changed supplier | Actual contract and delivered interval | Each supplier/property link | per reference flow | Positive R; unit match; signed no-overlap matrix |
| cp_head_lease | provision | head_lease | Supplier scope, activity units and inventory-reference contract | specific service; activity; unit; dates; actual R; V; property extent; stages/components; other owners; exclusions | Obtain supplier native inventory reference and included component list; match service extent and period before expansion. Mandatory derivation and reconciliation before delivery: native_attribution then supplier_expand, normalized once Process-owned view of the same source event IDs; partition source quantity across views once, never sum duplicate raw totals. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | supplier-native unit | Each procurement and changed supplier | Actual contract and delivered interval | Each supplier/property link | per reference flow | Positive R; unit match; signed no-overlap matrix |
| cp_materials | operation | own maintenance consumption | Paint purchase, stock, work-order and return records | lot ID; opening; receipts; transfer in/out; measured use; separately measured irreversible unused damage; unused returns; closing; posted/unposted child state; original vector and stock owner; H; actual waste dispatch | Weigh actual work-order consumption; reconcile unused and wasted masses; inspect purchase supplier scope. Mandatory derivation and reconciliation before delivery: stock_balance then native_attribution and normalize_once Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Each work order and period stocktake | Opening through closing balance | Specific paint and responsible property | per reference flow | Weighed balances and transfer IDs |
| cp_refrigerant | operation | R134a charge, leaks and recovery | Equipment charge register, cylinder stock and recovery tickets | I/U/S boundary and lot IDs; opening/closing kg; source and destination transfer IDs; first new charge; external direct charge; recovery and reuse; charged-equipment inflow/outflow; evidenced air loss and non-emitted discard by boundary; external reusable recovery; unused returns; posted/unposted child quantities and original vector/owner; actual treated kg, route, receipt, pending cohort and scenario replacement ID; unexplained residual | Weigh and reconcile I/U/S independently with paired internal transfer IDs; verify air loss, non-emitted discard and child posting state from records. Unknown residual is a gap, not measured air. Match downstream actual treatment and pending obligations to the originating lot. Mandatory derivation and reconciliation before delivery: Maintain three disjoint mass boundaries with paired transfer IDs and lot posting status. Installed I: opening_I + new_charge + recovered_charge + equipment_in = closing_I + recovery_to_S + equipment_out + air_I + nonemitted_discard_I. Unused cylinder U: opening_U + external_receipts + transfer_in = closing_U + charge_to_I + unused_returns + transfer_out + air_U + nonemitted_discard_U. Recovered stock S: opening_S + recovery_from_I + transfer_in = closing_S + recovered_charge_to_I + external_recovery + transfer_out + air_S + nonemitted_discard_S. Direct external charges enter I once and bypass U; internal transfers cancel and never create new manufacture. Each air/discard quantity must be evidenced; unexplained balance residual remains unresolved, not inferred leakage. Atmospheric E = air_I + air_U + air_S, attributed once. New upstream supply U_new = previously unposted first charge/use + attributable evidenced irreversible air loss and non-emitted discard of previously unposted stock. These child dispositions are disjoint; previously posted charge/recovered gas carries its existing vector H, not new manufacture. Preserve quantity, original vector and posted/unposted state through unused returns, closing stock and transfers; unknown history blocks completeness. External reusable recovery and non-emitted irrecoverable discard are distinct waste-route quantities, never air. Attribute native quantities once, normalize once, and expand owned treatment once only after route and actual treatment evidence; retain pending treatment as a separate replaceable scenario/gap. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Each charge/recovery/event and period close | Same equipment fleet and period | R134a only; add separate cards for other actual species | per reference flow | Charge/cylinder balances and dispatch tickets |
| cp_recovery_closure | closure | recovered_r134a | Equipment charge register, cylinder stock and recovery tickets | I/U/S boundary and lot IDs; opening/closing kg; source and destination transfer IDs; first new charge; external direct charge; recovery and reuse; charged-equipment inflow/outflow; evidenced air loss and non-emitted discard by boundary; external reusable recovery; unused returns; posted/unposted child quantities and original vector/owner; actual treated kg, route, receipt, pending cohort and scenario replacement ID; unexplained residual | Weigh and reconcile I/U/S independently with paired internal transfer IDs; verify air loss, non-emitted discard and child posting state from records. Unknown residual is a gap, not measured air. Match downstream actual treatment and pending obligations to the originating lot. Mandatory derivation and reconciliation before delivery: Maintain three disjoint mass boundaries with paired transfer IDs and lot posting status. Installed I: opening_I + new_charge + recovered_charge + equipment_in = closing_I + recovery_to_S + equipment_out + air_I + nonemitted_discard_I. Unused cylinder U: opening_U + external_receipts + transfer_in = closing_U + charge_to_I + unused_returns + transfer_out + air_U + nonemitted_discard_U. Recovered stock S: opening_S + recovery_from_I + transfer_in = closing_S + recovered_charge_to_I + external_recovery + transfer_out + air_S + nonemitted_discard_S. Direct external charges enter I once and bypass U; internal transfers cancel and never create new manufacture. Each air/discard quantity must be evidenced; unexplained balance residual remains unresolved, not inferred leakage. Atmospheric E = air_I + air_U + air_S, attributed once. New upstream supply U_new = previously unposted first charge/use + attributable evidenced irreversible air loss and non-emitted discard of previously unposted stock. These child dispositions are disjoint; previously posted charge/recovered gas carries its existing vector H, not new manufacture. Preserve quantity, original vector and posted/unposted state through unused returns, closing stock and transfers; unknown history blocks completeness. External reusable recovery and non-emitted irrecoverable discard are distinct waste-route quantities, never air. Attribute native quantities once, normalize once, and expand owned treatment once only after route and actual treatment evidence; retain pending treatment as a separate replaceable scenario/gap. Process-owned view of the same source event IDs; partition source quantity across views once, never sum duplicate raw totals. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Each charge/recovery/event and period close | Same equipment fleet and period | R134a only; add separate cards for other actual species | per reference flow | Charge/cylinder balances and dispatch tickets |
| cp_waste | closure | waste dispatch and treatment | Weighbridge, wastewater and authorised treatment receipt | specific waste; generation; opening/closing storage; measured dispatch; dispatch cohort and date; received stock; actual treated quantity/date; pending portion; destination/status split; actual/modelled treatment; R_t; V_t; included stages; existing vector owner | Use measured dispatch as primary; reconcile stock/generation; match treatment to the originating dispatch cohort; confirm route/status partition, compatible positive R_t and one treatment owner. Mandatory derivation and reconciliation before delivery: waste_dispatch -> native_attribution -> normalize_once gives b_dispatch; partition into b_t; I_t=(b_t/R_t)*V_t joins I_final once; retain pending/modelled status Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg; m3 | Each dispatch and closing stocktake | Actual dispatch window; separate future obligations | Property-specific segregated waste | per reference flow | Mass/volume and dispatch-cohort reconciliation; R_t/unit/stage evidence; treatment ownership and no-overlap matrix |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| delivered_quantity | rental_service | For each unit/reference cycle j, construct and freeze S_ref,j from the complete signed schedule within [r0,j,r1,j), duration T_ref=31,536,000 s; A_ref,j=measure(union S_ref,j)>0. Let P_j=S_ref,j intersect valid contract rights intersect observation window [start,end). Let F_j be documented unusable intervals within P_j, including failures without formal contract suspension. A_del,j=measure(P_j minus union F_j). Q=sum_j(A_del,j/A_ref,j) within one compatible stratum. Agreed closed windows belong to neither P nor F and contribute no output. Do not reset A_ref to clipped P, or divide the ratio by T_ref again. Expand local schedule times using the declared timezone/version and gap/fold rule before UTC unions; clip and deduplicate all intersections. Split cross-cycle windows at reference boundaries and retain complete A_ref per cycle; different schedules/A_ref values form separate strata. A_ref=0 or missing blocks reference definition; P empty with valid A_ref gives zero Q and retains burden. Unknown usable-access evidence leaves A_del unresolved and blocks normalized completeness; a signed contract alone does not prove delivery. | cp_output; S_ref; A_ref; contract rights; observation window; P_j; F_j; timezone/gap/fold rule | Q; Item(s) | `ghg-product-2011` |
| energy_convert | electricity | C_MJ = C_kWh * 3.6; retain raw meter value and do not reconvert MJ. | cp_operations; C_kWh | C_MJ |  |
| native_attribution | all inventory rows | Convert raw units to row-native C, validate C and disjoint D under al_subdivide, and apply that rule once. For zero C_rem pass B=D without division. For positive C_rem require valid complete drivers and finite positive sum_all d; otherwise preserve unallocated C_rem and block normalized completeness. Keep vacancy/repair/failure and other-function residuals. Transfer only the declared rental-pool residual by al_idle; B_s includes direct, shared and transferred residual once. An already-attributed B bypasses attribution. | C; D_s; C_rem; all d; allocation status; cp_operations; cp_land; cp_suppliers | B_i; row-native unit | `ghg-product-2011` |
| capital_stage | building_shell, parking_pavement | For one original asset, original native size N0 and compatible life seconds L: f_period = elapsed/L capped by remaining fraction; split f_period over all users/idle states with sum shares=1; B_i=N0*f_i. On life revision retain f_previous and allocate remaining (1-f_previous) over revised remaining life; never retrospectively reset to zero. At retirement residual = 1-f_previous-sum(current_phase_f); post residual once and close to 1. Each component vintage has separate N0 and life. | cp_assets; N0; L; prior fractions; elapsed; current phase allocations | B_i; original-asset native unit | `ghg-product-2011`; `rics-wlca-2024` |
| supplier_expand | building_shell, parking_pavement, land_levelling, head_lease, electricity, natural_gas, district_heat, tap_water, cleaning, management, paint, r134a | Choose post-Q expansion only: consume b_i=B_i/Q already produced by normalize_once without a second division, then I_i=(b_i/R_i)*V_i. R_i>0 is the exact native reference amount of supplier vector V_i, unit-compatible with B_i. For a whole-building vector, R_i uses ORIGINAL whole-building size, never leased/attributed area. Capital cards retain N0=1 original asset Item(s) and R_i=1 same original asset Item(s). If the supplier vector V_A is per R_A m2, first construct the whole-original-asset vector V0=(A0/R_A)*V_A from original surveyed A0, then use V0 with R_i=1 Item(s); attributed/leased area cannot replace A0. Do not feed I back into B or divide I by Q again. This rule expands product inputs only; owned downstream waste treatment follows waste_dispatch and joins the same I_final sum. For natural_gas and r134a only the unposted consumed/lost child quantity enters fresh product B. Posted child vectors use the separate H/Q branch; total physical removed quantity is retained separately and cannot also be expanded. For paint apply stock_balance: expand only unposted use/damage B; posted child H is excluded. | B_i; Q; R_i; V_i; cp_assets; cp_suppliers | I_i; expanded inventory per reference service | `ghg-product-2011` |
| normalize_once | all inventory rows | b_i=B_i/Q for each native row once, only with positive finite same-stratum Q and resolved allocation. Product inputs use supplier_expand; direct elementary rows use b_e directly. Dispatched waste links remain native normalized waste amounts b_dispatch and feed the post-Q treatment path in waste_dispatch, not an elementary emission. Final inventory I_final=sum owned product-input vectors I_i + sum owned downstream-treatment vectors I_t + sum direct elementary b_e. Each component/stage appears in one sum only. Missing/zero Q or unresolved nonzero allocation/treatment burden blocks a complete normalized result; never substitute zero or divide an already normalized vector again. Add previously posted consumed/lost gas cohort vector H/Q once under refrigerant_balance, without fresh expansion; add the disjoint refrigerant_disposal treatment vector once. The same conserved H/Q path applies to previously posted fuel children; it is disjoint from fresh fuel supplier expansion. The same conserved H/Q branch also covers posted paint children under stock_balance; fresh paint B excludes them. | B_i; Q; cp_output; I_i; I_t; direct elementary b_e; allocation/treatment status | b_i; I_final per reference service |  |
| fuel_balance | natural_gas, fossil_co2 | Net supply = opening stock + receipts - unused returns - closing stock; reconcile burned fuel plus losses/waste separately. Upstream supply uses net consumed/removed fuel, combustion uses burned fuel and measured NCV. Direct fossil CO2 uses measured net exhaust or documented carbon balance. Convert captured kgC by 44/12 before subtracting kgCO2; measured net exhaust receives no second capture subtraction. Each fuel child records original supplier vector and prior posting state. Only unposted consumed/lost quantity is freshly expanded. Posted consumed/lost vectors are reassigned from the original stock account to this cohort and added once as H/Q under normalize_once. Closing/returns/transfers retain state; missing history blocks completeness, not a zero or fresh-manufacture assumption. Include documented stock transfers: net removed = opening + receipts + transfers_in - unused_returns - transfers_out - closing; all terms use matched fuel units. | cp_operations; fuel stock; burned; loss; NCV; exhaust/capture units | B_fuel; B_CO2 |  |
| stock_balance | paint, paint_waste | For each paint lot reconcile opening + receipts + transfers_in = used + irreversible_unused_damage + unused_returns + transfers_out + closing. Used and damaged masses are separate measured dispositions, not unexplained residual. Fresh upstream B contains only attributable unposted used + damaged children. Posted used/damaged children transfer their original vector H from the stock account to this cohort without fresh manufacture; preserve quantity, vector and state for closing, returns and transfers. normalize_once adds that H/Q once, and supplier_expand uses only fresh B. Unknown history or unexplained mass blocks completeness. Direct measured use is not reduced by unused returns; actual waste dispatch/treatment remains independent. | cp_materials; stock and transfer masses | B_paint; reconciled stock |  |
| refrigerant_balance | r134a, r134a_air, recovered_r134a, r134a_discard | Maintain three disjoint mass boundaries with paired transfer IDs and lot posting status. Installed I: opening_I + new_charge + recovered_charge + equipment_in = closing_I + recovery_to_S + equipment_out + air_I + nonemitted_discard_I. Unused cylinder U: opening_U + external_receipts + transfer_in = closing_U + charge_to_I + unused_returns + transfer_out + air_U + nonemitted_discard_U. Recovered stock S: opening_S + recovery_from_I + transfer_in = closing_S + recovered_charge_to_I + external_recovery + transfer_out + air_S + nonemitted_discard_S. Direct external charges enter I once and bypass U; internal transfers cancel and never create new manufacture. Each air/discard quantity must be evidenced; unexplained balance residual remains unresolved, not inferred leakage. Atmospheric E = air_I + air_U + air_S, attributed once. New upstream supply U_new = previously unposted first charge/use + attributable evidenced irreversible air loss and non-emitted discard of previously unposted stock. These child dispositions are disjoint; previously posted charge/recovered gas carries its existing vector H, not new manufacture. Preserve quantity, original vector and posted/unposted state through unused returns, closing stock and transfers; unknown history blocks completeness. External reusable recovery and non-emitted irrecoverable discard are distinct waste-route quantities, never air. Attribute native quantities once, normalize once, and expand owned treatment once only after route and actual treatment evidence; retain pending treatment as a separate replaceable scenario/gap. | cp_refrigerant; I/U/S masses; paired transfers; posting-state vectors; actual/pending treatment | New U_new, conserved H, total evidenced air E, disjoint recovery/discard and unresolved residual | rics-wlca-2024 |
| refrigerant_disposal | r134a_discard | For the originating dispatch cohort reconcile pending_open + dispatch + transfers_in = actual_treated + pending_close + transfers_out. Native dispatch and actually treated T are distinct. Owned treatment contributes (T/Q)/R_t*V_t once, with positive compatible kg reference R_t and documented destruction route/stage scope; do not also expand dispatch or supplier-contained treatment. Add this vector once to the final inventory. Pending portions remain a gap or separately labelled scenario replaced by the matching actual record. New/previously posted upstream burden follows refrigerant_balance independently of waste treatment. | cp_refrigerant; cp_waste; T; Q; R_t; V_t | Disjoint actual treatment vector and pending ledger | rics-wlca-2024 |
| waste_dispatch | wastewater, concrete_waste, paint_waste, recovered_r134a | Use measured dispatched mass/volume as native C_dispatch; generation+opening storage-closing storage reconciles it but is not posted again. After native_attribution obtain B_dispatch for the service stratum; normalize_once produces b_dispatch=B_dispatch/Q exactly once. Partition b_dispatch into disjoint destination/status quantities b_t, with sum b_t=b_dispatch for complete downstream coverage. Match actual treated quantities to their dispatch cohort; distinguish generation, dispatch, received stock and completed treatment. Untreated/pending portions use a separately labelled justified downstream scenario or remain explicitly incomplete. For each owned treatment route require finite R_t>0 in the same waste-native unit and compatible treatment inventory V_t; compute I_t=(b_t/R_t)*V_t once, with no further Q division. Include I_t in I_final through normalize_once. If a verified supplier or existing treatment vector already owns that same route/stage, link to it instead of expanding again. Waste links are not extra elementary emissions. Actual and modelled treatment for the same portion are alternatives; actual closure replaces/reconciles its earlier scenario, never adds to it. | cp_waste; cp_refrigerant; C_dispatch; Q; destination/status partition; R_t; V_t; existing vector owner | B_dispatch; b_dispatch; b_t; I_t; I_final linkage |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all strata | A function/size/delivery-responsibility stratum and evidence of each conditional card occurring or absent are required. Actual unlisted flows create new specific cards with identity gaps tracked; never treat silence as zero. | Survey, lease matrix and completeness review |
| dq_identity | all inventory rows | Use verified official selected-flow identity and property/unit chain; unresolved UUIDs stay blank. Verified count support does not prove rental identity or area-time equivalence. | Official original objects and integrity-bound receipts |
| dq_period | all quantities | Same period/site/stratum for Q and B; justified vintages and scenarios for capital/future obligations, temporal/geographic/technology mismatch and uncertainty disclosed. | Ledger, supplier references, alternatives and sensitivity |
| dq_ecology | land strata and all-impact claims | Land status, actual changes and applicable non-GHG methods must be evidenced; carbon guidance is not proof of water, toxicity, biodiversity or soil completeness. Missing relevant methods/data retain an explicit incomplete result. | Site baseline, primary method and coverage/gap assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | reference output | Verify required qualifiers, exact service link, frozen full-cycle S_ref and finite positive A_ref, timezone/gap/fold resolution, clipped usable-access interval unions and Q=sum A_del/A_ref without a second time division. Full reference delivery must give Q=1 and all promised access failed must give Q=0 regardless of formal contract status. Zero Q retains burdens without a normalized result. Reject mixed-function/geometry/schedule/A_ref pooling without separate strata. | `ghg-product-2011` |
| vr_conservation | all inventory rows | Check dimensional raw/native/B/b/I stages and residual conservation. Require finite nonnegative same-native-unit C/D, disjoint D with sum D<=C, compatible finite nonnegative supplied drivers and positive finite all-beneficiary driver sum for positive C_rem. Verify zero-residual division bypass and block positive-residual missing/zero-driver cases with unresolved burden retained. Check original capital scale, supplier/treatment R>0 and unit match, life revisions, retirement including current-phase fractions, one normalization and I_final inclusion of owned treatment vectors. Unsupported finite algebra remains manual review, not a pass. | `ghg-product-2011`; `rics-wlca-2024` |
| vr_interfaces | suppliers, waste and tenant activity | Verify stage/component ownership, no duplicate supplier contents, native supplier reference closure, actual dispatch/treatment owner, fuel/refrigerant/stock balances and physical landlord/tenant responsibilities; disclose exclusions and unresolved method/identity coverage. Verify I/U/S air and non-emitted losses with evidence, paired gas transfers, and fuel/gas child posted-state vector conservation. Missing history, unexplained residual or unmatched actual treatment remains incomplete. | `ghg-product-2011`; `rics-wlca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Input of the exact qualified rental stratum to an occupier/property study; preserve separate stratum vector and source period. |
| allowed_use | Scenario-specific rental inventory with explicit property and lifecycle responsibility. |
| excluded_use | Universal per-rent or per-value factor, comparison across unlike spaces/land/parking/terms, automatic whole-tenant footprint or claim of complete ecological LCA from carbon-only sources. |
| required_metadata | property function stratum; unique unit/site and geometry; measured usable/land area and parking capacity where relevant; permitted use and mixed-use split; leaseholder/owner and head-lease chain; bare/shell/fitted/serviced condition; complete reference access/closure schedule with A_ref and quality/fulfilment evidence; utility/maintenance/fit-out/end-of-life party matrix; reference and observation endpoints with timezone/DST resolution; Q and clipping; vacancy/failure treatment; original asset scale and life ledger; supplier reference and included stages; land-use and impact-method scope |
| required_quality_disclosure | Performed/skipped checks, unresolved UUID rows and support fields, supplier/land method gaps, actual/modelled stages, allocation and residual ledgers, uncertainty and functional comparability. |
| update_trigger | Changed geometry/use, lease obligation, quality/access, supplier boundary, asset life/retirement, meter/land baseline, head lease or relevant method. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF pp.394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category includes and neighbouring rental/trade/management distinctions only; no lifecycle factors. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service function/reference, transparent boundary and allocation principles for GHG accounting; formulas here are authored accounting identities, not source-mandated rental equations or empirical factors. |
| rics-wlca-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd ed. September 2023, Version 3 August 2024; PDF pp.26–29,35,44–45,210 (Figure2, sections3.1/3.6, TableP1). https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Built-asset stage and component/party architecture. Office landlord/tenant table is an example, not a universal property boundary. No adopted default asset life, factor, cut-off or proof of complete land/ecological LCA. |
