---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.real-estate-appraisal-services-on-a-fee-or-contract-basis
status: candidate
content_maturity: authored_methodology
language: en-US
sync_with: pcr.zh-CN.md
---

# Real estate appraisal services on a fee or contract basis


## 1. Scope and Applicability

This cross-provider category covers fee/contract appraisal of residential and nonresidential buildings and land, including vacant and subdivided land, across property interests, providers and valuation methods. Desktop, inspection-based, standalone-property and portfolio work remain qualified strata. CPC classification establishes the category; it does not establish environmental equivalence. This methodology concerns the appraisal service itself.

Appraisal scope and quality descriptors are informed by `un-cpc3-2025` and bounded historical functional guidance `occ-appraisal-2010`; specific accounting formulas are authored rules, not externally mandated factors.


## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.real-estate-appraisal-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 72240; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Appraisal of residential/nonresidential buildings with or without land; residential/nonresidential land and vacant/subdivided land; professional or automated-assisted appraisal when a qualified completed opinion is delivered. |
| excluded_products | Property sale/rental, brokerage, management, financing, construction and bare asset registers or raw automated prices without an appraisal opinion. |
| representative_product | One completed scoped appraisal assignment with declared basket and quality; no provider/model is privileged. |
| production_route | Engagement -> research -> desktop and/or necessary inspection -> valuation analysis -> report/review -> delivery, corrections and archiving. |
| market_state | Completed fee/contract service delivered to intended users; scope and geography-specific. |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a fee/contract appraisal opinion for the identified residential/nonresidential building and/or land interest basket, including vacant or subdivided land, to intended users for the stated purpose. |
| How much | One completed appraisal assignment (one unique assignment ID and accepted final report for its declared basket); Q is the positive finite count of such assignments in one functionally homogeneous completed cohort. A portfolio is one declared basket, not automatically one output per property. |
| How well | Agreed property interests, intended use/users, valuation date and basis, research/inspection depth, assumptions, methods and reconciliation, competent review and delivery acceptance are documented. An unreviewed automated price or asset inventory alone is not the completed appraisal. |
| How long or cycle | One documented assignment from acceptance to final accepted delivery plus declared correction/archive obligations. Record actual start/end instants in UTC and local timezone; elapsed hours=(end-start seconds)/3600. Calendar dates include real leap days; no default duration or property lifetime. |
| reference_flow_link | rf_appraisal |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed fee or contract real estate appraisal assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | property class and land status; identified property-interest basket and property count; valuation purpose and intended users; valuation basis and effective date; desktop or site-inspection route and limitations; assignment scope and report quality; geography and provider coverage; completion cohort and elapsed assignment duration; portfolio and revision counting policy; postdelivery obligation and scenario boundary |

Declare every required qualifier in the dataset metadata or reference-output description. Count support is dimensional only; it does not verify the unresolved appraisal flow or make unlike baskets comparable.


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_output | completed reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count accepted assignment IDs, Q; one normalized assignment=Q/Q. Do not substitute property count, floor area, money or elapsed hours. |
| m_energy | office and inspection electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; measured electricity converted before attribution and B/Q; provider and voltage remain dataset-specific. |
| m_time | durations and intervals | elapsed duration | h | Use half-open [start,end) instants; seconds/3600=h. Clip resource observations and retain WIP history, real calendar/leap days and archive horizon. No property lifetime or fixed month is an assignment duration. |


## 5. System Boundary


### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted appraisal engagement with defined property-interest basket, purpose, valuation date and route. |
| starting_condition_role | Service-contract starting fact; upstream resources remain required, not environmentally free. |
| product_classification_scope | All CPC72240 appraisal functions with explicit property/quality strata. |
| recursive_input_rule | Record distinct subcontract appraisal as one supplied input with qualified scope/reference and verified upstream coverage; stop recursion at that supplier dataset without omitting its physical lifecycle or counting its resources again. |
| upstream_dataset_requirement | Unit-compatible supplier vectors for actual service/material/asset configuration and positive reference R, geographic/temporal coverage and exclusions; disclose unresolved identity or coverage. |
| disclosure | Completed cohort, WIP/failed/idle treatment, actual/scenario split, supplier component ownership and every excluded or unknown quantity. |


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all appraisal routes | Cover all provider/brand variants within CPC72240, including residential/nonresidential buildings and associated land, separate land and vacant/subdivided land. Keep purpose, quality, inspection intensity and portfolio strata separate; blended results need a disclosed actual composition and cannot establish stratum equivalence. | `un-cpc3-2025` |
| b_service | service and appraised asset | The appraised property is the subject of information and valuation, not the physical product constructed, traded, rented or operated by this appraisal. Exclude its independent construction, tenant operation, sale money, ownership transfer and financing. Include actual incremental inspection lighting/access, client participation caused by the assignment, and appraiser office/equipment/transport lifecycle. Separately contracted construction, brokerage, management and rental are separate outputs with disjoint resource attribution. | `un-cpc3-2025` |
| b_lifecycle | foreground and supplier boundary | Include engagement, records research, modelling, inspection where required, report/review, corrections and retention obligations. Include upstream physical supply, capital manufacture/construction, maintenance/refurbishment, resource operation and end-of-life. Supplier vector coverage is item-specific; never add its included electricity, vehicle, server, building, fuel or treatment again. Assign one owner to each lifecycle component. Capital future end-of-life is a tagged scenario replaced by actual treatment, not added to it. | `ghg-product-2011` |
| b_discovery | conditional inventory | Every card is conditional on actual occurrence except the reference output. Record absence evidence. Add individual cards/protocols for actual unlisted chemicals, heat carriers, equipment, cleaning, refrigerants, waste and emissions before claiming completeness. No generic bundle or missing UUID may become a zero. Unknown supplier coverage remains a gap. Nutrition and independently chosen client activity are outside this assignment; necessary incremental participation is included. | `ghg-product-2011` |


## 6. Process Inventory Structure


### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| office | Office, research and shared resources | required | When actual resource is used; record absence for each conditional card. | foreground | Native cohort B, normalized by Q once. |
| site | Inspection and incremental travel | conditional | When actual resource is used; record absence for each conditional card. | foreground | Native cohort B, normalized by Q once. |
| delivery | Appraisal completion and delivery | required | When actual resource is used; record absence for each conditional card. | foreground | Native cohort B, normalized by Q once. |


### Process: Office, research and shared resources (`office`)


#### Inputs


##### Product flows


###### Alternating current (`office_electricity`)

Mandatory quantity derivation: Metered office consumption converted kWh*3.6, less supplier-contained use; attributable native B then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value / MJ

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### District heating heat (`district_heat`)

Mandatory quantity derivation: Measured delivered heat; separate actual heating technology and heat not supplied. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: District heating heat

- Flow property / unit: Energy / MJ

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Office building (`office_building`)

Mandatory quantity derivation: Original whole office building equivalent B from phase-specific area-hour drivers; supplier vector includes manufacture/construction and declared maintenance/end-of-life only, excluding separately metered operation. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Office building

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Laptop computer (`laptop`)

Mandatory quantity derivation: Original laptop equivalents B from evidenced asset-hour capacity phases, including manufacture and explicitly declared maintenance/end-of-life. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Laptop computer

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Laser distance meter (`laser_meter`)

Mandatory quantity derivation: Original instrument equivalents B from actual instrument-hour phases, including production and maintenance/end-of-life coverage. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Laser distance meter

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Uncoated office printing paper (`paper`)

Mandatory quantity derivation: Consumed paper plus irreversible attributable unused loss from unposted stock; exclude unused returned stock and avoid crediting it twice. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Uncoated office printing paper

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Black laser printer toner cartridge (`toner`)

Mandatory quantity derivation: Actual consumed complete black toner cartridges plus irreversible unposted cartridge loss; the supplier article includes toner and casing, never expand those components again. Native B then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Black laser printer toner cartridge

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Tap water (`tap_water`)

Mandatory quantity derivation: Measured supply, density conversion only with measured/justified temperature and density. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Tap water

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Activated-sludge treatment service for municipal wastewater (`sewer_treatment`)

Mandatory quantity derivation: Actually treated municipal-wastewater influent T in m3 only for a documented compatible activated-sludge plant route and influent loading; separate from water intake and wastewater dispatch. Supplier boundary covers pumping, aeration/settlement, actual effluent releases, screenings/grit and sludge treatment through documented final fates. Identify whether transport/sludge processing is supplier-contained; missing residue fate or treatment stages remain explicit gaps. Other technologies require distinct specific cards or an unresolved route gap, without excluding appraisal variants. T/Q expands once under one owner; no assumed recovered-energy/material credit.

Original collection and normalization context: per declared reference flow


For this card, T means the evidenced actually processed input quantity; facility receipt alone remains pending under c_waste.

Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Activated-sludge treatment service for municipal wastewater

- Flow property / unit: Volume / m3

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sewer_treatment)
  - Upper: max(H_sewer_treatment)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for sewer_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Virtual machine compute service (`cloud_compute`)

Mandatory quantity derivation: Actual vCPU-seconds/3600, including evidenced reserved idle capacity; do not infer reservation from a discount. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Virtual machine compute service

- Flow property / unit: Virtual processor time / vCPU*h

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Internet data transfer service (`network_transfer`)

Mandatory quantity derivation: Actual transferred bytes/10^9 with distinct direction/provider boundary; no repeated own router electricity included by supplier. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Internet data transfer service

- Flow property / unit: Information size / GB

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_transfer)
  - Upper: max(H_network_transfer)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for network_transfer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Cadastral property record retrieval service (`land_record`)

Mandatory quantity derivation: Actual individual record-retrieval requests; supplier data service is not property ownership or title transfer. Native B after unique attribution; B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Cadastral property record retrieval service

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office`

- Sources: `ghg-product-2011`


###### Hydropulping and deinking recycling service for waste office paper (`paper_treatment`)

Mandatory quantity derivation: Actually treated kg T of compatible waste office printing paper at documented hydropulping/deinking recycling, matched to dispatch and supplier article. Supplier boundary includes sorting/pulping/deinking, recovered pulp, air/water releases and actual screening rejects/deinking sludge through evidenced downstream fates. State supplier containment for each stage; unmatched residues remain explicit gaps and cannot imply recycling closure. Other paper treatment technologies need distinct specific cards or gaps. T/Q then one own-treatment expansion only if not already supplier-contained; pending scenario replaced by actual; no default recovery credit.

Original collection and normalization context: per declared reference flow


For this card, T means the evidenced actually processed input quantity; facility receipt alone remains pending under c_waste.

Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Hydropulping and deinking recycling service for waste office paper

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office_waste`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Controlled incineration service for waste black toner cartridges (`toner_treatment`)

Mandatory quantity derivation: Actually treated kg T of identified spent black toner cartridges including compatible casing/residual toner at a documented controlled-incineration facility route; do not use this card for remanufacturing or recycling. Supplier boundary includes actual combustion/air controls, emitted elementary flows, bottom ash and fly-ash/scrubber residues through documented downstream treatment/final fates. Unknown residue treatment is an explicit gap, not complete disposal. Other technologies need distinct specific cards or route gaps without narrowing appraisal scope. One owner expands T/Q only if not supplier-contained; pending scenario replacement and no assumed energy/material credit.

Original collection and normalization context: per declared reference flow


For this card, T means the evidenced actually processed input quantity; facility receipt alone remains pending under c_waste.

Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Controlled incineration service for waste black toner cartridges

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office_waste`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_toner_treatment)
  - Upper: max(H_toner_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for toner_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


##### Waste flows


###### Waste office printing paper (`paper_waste`)

Mandatory quantity derivation: Measured actual dispatch mass B distinct from generated/stored/actually-treated quantity; B/Q for waste ledger only, never automatic supplier expansion.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Waste office printing paper

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office_waste`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Waste black toner cartridge (`toner_waste`)

Mandatory quantity derivation: Measured actual dispatch mass B distinct from generated/stored/actually-treated quantity; B/Q for waste ledger only, never automatic supplier expansion.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Waste black toner cartridge

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_office_waste`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_toner_waste)
  - Upper: max(H_toner_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for toner_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows


### Process: Inspection and incremental travel (`site`)


#### Inputs


##### Product flows


###### Rail passenger transport service (`rail_travel`)

Mandatory quantity derivation: Actual passenger distance of attributable inspector/client travel. Native B, one trip share then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Rail passenger transport service

- Flow property / unit: Passenger distance / passenger*km

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`


###### Passenger transport service by taxi (`taxi_travel`)

Mandatory quantity derivation: Actual supplied passenger distance, including provider-contained deadhead and vehicle life once. Native B, one trip share then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Passenger transport service by taxi

- Flow property / unit: Passenger distance / passenger*km

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`


###### Passenger car (`car_asset`)

Mandatory quantity derivation: Original car equivalent B_asset=sum(r_k*d_target,k/C_k) from valid disjoint vehicle-km capacity phases; owned use only, excluding taxi/rail supply. d_target already includes the one actual trip/purpose attribution. B_asset bypasses another trip share; divide by Q once, then expand its original-asset supplier vector once.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Passenger car

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`


###### Motor gasoline (`petrol`)

Mandatory quantity derivation: Stock-reconciled consumed petrol; upstream provision also includes attributable irreversible supply loss, separate from fuel burned. Native B, one trip share then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Motor gasoline

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_petrol)
  - Upper: max(H_petrol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for petrol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Automotive diesel (`diesel`)

Mandatory quantity derivation: Stock-reconciled consumed diesel; upstream provision also includes attributable irreversible supply loss, separate from fuel burned. Native B, one trip share then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Automotive diesel

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Alternating current (`site_electricity`)

Mandatory quantity derivation: Measured incremental inspection lighting/access and owned-car charging kWh*3.6, with loss and charger boundary disclosed; exclude supplier-contained electricity. Native B then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value / MJ

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_site_electricity)
  - Upper: max(H_site_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for site_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### 1,1,1,2-Tetrafluoroethane (`r134a_supply`)

Mandatory quantity derivation: Actual external R134a supply consumed from unposted lots plus attributable irreversible supply losses; internal recovered transfer and already-posted gas are not new manufacture. Native B then B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: 1,1,1,2-Tetrafluoroethane

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`


###### Rotary-kiln thermal destruction service for waste R134a (`r134a_treatment`)

Mandatory quantity derivation: Actually treated kg T of identified waste R134a at a hazardous-waste rotary-kiln thermal destruction service, only when that exact route and compatible gas/cylinder acceptance are documented. Include supplier-contained transport, destruction air releases, scrubber effluent and solid-residue treatment through evidenced final fates; unmatched residues remain explicit gaps. Exclude reusable recovered-gas transfers and supplier-contained duplication; no assumed recovery credit. T/Q then one supplier expansion; pending scenarios are replaced by actual treatment.

Original collection and normalization context: per declared reference flow


For this card, T means the evidenced actually processed input quantity; facility receipt alone remains pending under c_waste.

Conditional on documented R134a occurrence and the specific downstream route; actual provider waste/configuration and physical containment must match. Unknowns remain gaps.

- Selected flow: Rotary-kiln thermal destruction service for waste R134a

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_treatment)
  - Upper: max(H_r134a_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


##### Waste flows


###### Waste 1,1,1,2-tetrafluoroethane (`r134a_waste`)

Mandatory quantity derivation: Measured non-emitted waste R134a dispatch W, with cylinder/recovered origin and child posted-state retained; not a mass-balance residual or air emission. W/Q is only the waste ledger; treatment uses distinct evidenced actually treated T. Supplier-contained disposal is recorded for closure without another expansion.

Original collection and normalization context: per declared reference flow


Conditional on documented R134a occurrence and the specific downstream route; actual provider waste/configuration and physical containment must match. Unknowns remain gaps.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows


###### Carbon dioxide, fossil, to air (`carbon_dioxide`)

Mandatory quantity derivation: Fossil-origin measured net CO2 exhaust or fossil carbon actually oxidized to CO2 times44/12; biogenic carbon/CO2 is a separate conditional row, never silently fossil; reconcile CH4/CO/other carbon, residuals and capture; no second subtraction from net exhaust. Direct elementary B/Q, no supplier expansion.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Carbon dioxide, fossil, to air

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carbon_dioxide)
  - Upper: max(H_carbon_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carbon_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Methane, fossil, to air (`methane`)

Mandatory quantity derivation: Actual measured or justified fossil-origin fuel/technology-specific CH4; biogenic methane needs a separate conditional row; no unsupported universal emission factor. Direct elementary B/Q, no supplier expansion.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Methane, fossil, to air

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane)
  - Upper: max(H_methane)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Dinitrogen monoxide, to air (`nitrous_oxide`)

Mandatory quantity derivation: Actual measured or justified fuel/technology-specific N2O; no unsupported universal factor. Direct elementary B/Q, no supplier expansion.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Dinitrogen monoxide, to air

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrous_oxide)
  - Upper: max(H_nitrous_oxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrous_oxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: Sum actual evidenced R134a air losses from disjoint unused-cylinder stock, installed-car equipment and recovered-gas-stock boundaries once. Paired charged-equipment/recovery/reuse transfers are not air losses; non-emitted disposal is r134a_waste, actual destruction is r134a_treatment, and unexplained residuals remain unresolved. No assumed leak or emission by mass residual alone. Direct elementary E/Q with no supplier expansion, independently of upstream posted-state.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: 1,1,1,2-Tetrafluoroethane, to air

- Flow property / unit: Mass / kg

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_site`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Appraisal completion and delivery (`delivery`)


#### Inputs


##### Product flows


###### Subcontracted real estate appraisal assignment (`sub_appraisal`)

Mandatory quantity derivation: Actual distinct subcontract deliverable B, qualified compatible scope, no double-counted internal resource or final reference assignment. B/Q.

Original collection and normalization context: per declared reference flow


Include on documented occurrence; an absent exchange needs evidence, an unknown quantity remains unresolved.


- Selected flow: Subcontracted real estate appraisal assignment

- Flow property / unit: Number of items / Item(s)

- Amount rule: Derived exchange quantity per reference flow

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_delivery`

- Sources: `ghg-product-2011`


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


###### Completed fee or contract real estate appraisal assignment (`rf_appraisal`)

Mandatory quantity derivation: 1 Item(s)

Original collection and normalization context: per declared reference flow


The normalized reference output is mandatory; Q is defined by c_output and the full basket and quality qualifiers remain attached.


- Selected flow: Completed fee or contract real estate appraisal assignment

- Flow property / unit: Number of items / Item(s)

- Amount rule: 1 Item(s)

- Value mode: Calculated from collection (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: reference_flow

- Evidence kind: calculated_from_collection

- Collection protocol: `cp_delivery`

- Sources: `ghg-product-2011`


##### Waste flows


##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_native | all quantities | Use one typed path: raw record -> compatible native conversion -> disjoint attribution -> native B -> B/Q exactly once. Only eligible purchased-product/capital inputs P and own-treatment inputs T then undergo one supplier expansion. Direct elementary E is normalized E/Q without expansion; inherited already-expanded H is retained as H/Q without another expansion; waste dispatch W/Q is a separate physical ledger, not an environmental-vector input; reference output is excluded. Direct or already-attributed records, including phase-attributed capital B, bypass another share. Q counts completed qualified assignments, never hours, money, floor area or property count without explicit redefinition. Do not use appraised value, fee, rent or property area as a universal allocator. | `ghg-product-2011` |
| a_shared | shared resources and failed work | Subdivide first. Positive shared pools use evidenced causal drivers with complete finite nonnegative denominators including all beneficiaries, other services, failed/cancelled work and idle capacity. Allocate failed/idle support through a declared causal service-support policy once, with explicit residual account; unfinished-assignment resources remain WIP until the relevant cohort completes. A zero pool bypasses division. Positive pools with missing/zero denominator block attribution, rather than vanish. | `ghg-product-2011` |
| a_capital | owned capital and revised lives | For each original asset keep its whole-asset vector, original size, prior postings, phase opening remaining fraction r and frozen remaining service-capacity C together. Require finite 0<=r<=1. If r=0, post zero additional asset burden without dividing by C; this does not erase observed operation. If r>0 require finite C>0 in the same native unit as every driver d, complete finite nonnegative mutually disjoint drivers for all beneficiaries/failed/idle accounts, and sum(d_all)<=C with target d included once. Missing/invalid r, positive-residual C, drivers or prior postings block allocation; do not coerce to zero. Phase f=r*d/C is already attributed; never apply another trip/purpose share to f or native B. Advance r only at phase closure. Life changes open a new phase from r_after=r_before-sum(all current-phase postings), without resetting original burden; freeze r/C together or restate both consistently. Retirement allocates the remaining nonnegative fraction once, subtracting current-phase postings too. No default life/mass. Office-building m2*h is an asset driver; retain original whole-building supplier size. | `ghg-product-2011` |
| a_travel | travel and contracted work | Purchased passenger-distance includes actual service occupancy basis once; owned vehicle-distance uses measured route/purpose share once and separately accounts fuel/electricity, vehicle capital and direct emissions. Shared trips include every beneficiary and deadhead legs. Convert vehicle-km to passenger-km only with measured occupancy and service boundary. Outsourced appraisal inputs use actual subcontract scope and do not duplicate the same completed reference assignment or its included resources. | `ghg-product-2011` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.


### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | delivery | completed reference output and distinct subcontract inputs | assignment/report/version and subcontract register | assignment ID, scope basket, class, property count, purpose, intended users, valuation basis/date, route, limitations, start/end, acceptance, withdrawal, subcontract quantity and reference, correction/archive obligation | Match engagement to accepted final report and unique version chain; independently verify property/quality strata and supplier component scope. Mandatory derivation and reconciliation before delivery: Apply c_output; retain unfinished work separately, correction/withdrawal resource and failed-support allocation; subcontract B uses c_native then B/Q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); UTC seconds; h | each assignment/version and cohort closure | complete assignment lifetime including declared postdelivery obligations | all included providers and offices and subcontractors | per reference flow | engagement, report, signed acceptance, version audit, subcontract coverage and scenario basis |
| cp_office | office | office resources, capital and digital supply | meter/stock/asset-phase and supplier-service ledger | resource identity/readings/units/timestamps, original asset size, finite opening r in[0,1], frozen C, full drivers/prior postings, lots/posting state, vCPU-seconds/bytes, supplier R/coverage, wastewater T and compatible activated-sludge route/loading, effluent/sludge/grit fate | Read meters, stock and original-asset records and validate phase/driver bounds; match direct/shared quantities to assignments, supplier coverage and actual digital counters. Verify accepted wastewater loading/volume, activated-sludge technology, effluent and residue-chain receipts; retain unknown downstream fates as gaps. Mandatory derivation and reconciliation before delivery: c_native, c_stock, c_asset and c_digital produce native B; only then B/Q. Wastewater uses actual compatible activated-sludge accepted T and c_waste residue/supplier closure, with unverified stages retained as gaps. Clip each resource interval to [window start,window end); retain outside-window resource in its actual cohort ledger rather than truncating completed service life. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | MJ; kg; m3; Item(s); m2*h; h; vCPU*h; GB | meter interval, stock event, asset phase and actual billing interval | actual resource intervals intersecting all assignment phases, with cohort WIP roll-forward | all study offices, asset locations, cloud/network providers | per reference flow | calibration, bills, inventory/phase balances, complete beneficiary denominators, supplier metadata, inherited-vector audit, compatible wastewater acceptance/technology and effluent/sludge/grit final-fate receipts or explicit gaps |
| cp_site | site | incremental site work and travel | inspection/trip/fuel/vehicle and refrigerant ledger | inspection ID, necessity/participant, trip legs/mode, vehicle/passenger-km, occupancy/purpose driver, deadhead, asset identity and original size, finite phase r/C and prior postings, fuel lots/burned kg, kWh, CH4/CO/N2O/CO2 carbon/capture, separate unused/installed/recovered R134a stocks, paired child transfer IDs/kg/posting states, evidenced air loss, non-emitted dispatch W, evidenced actually treated T, technology/receipt, residue final fates, pending and unexplained residual | Reconcile inspection/trip/fuel records and each separate gas ledger with paired transfer receipts and observed losses/disposal. Read evidence of completed physical treatment, technology/containment and downstream residue evidence; unexplained residuals require investigation rather than emission inference. Collect necessary incremental client travel and validated technology-specific direct emissions. Mandatory derivation and reconciliation before delivery: Use c_stock separate U/E/H/W/T ledgers and c_waste route/actual-treatment closure. Apply trip attribution once when forming raw/native B or d_target; phase-attributed c_asset B bypasses a second share. Positive residual capital requires finite C>0 and0<=r<=1, complete bounded drivers; r=0 bypasses division. Native P/T B/Q then one supplier expansion; direct E/Q and inherited H/Q never expand; W/Q remains a separate dispatch ledger. Net CO2 measurement or reconciled carbon oxidation, never both. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | vehicle*km; passenger*km; kg; MJ; Item(s); h | each visit, trip, fuel/charge event and equipment transfer | all actual travel including cancelled visits and shared/deadhead legs | every included property visit and necessary participant | per reference flow | trip tickets/logs/occupancy, stock and child posting-state balances, paired gas-transfer receipts, evidenced air losses, non-emitted dispatch and evidence of completed treatment, exact technology, downstream residue-fate chain and uncertainty |
| cp_office_waste | office | paper/cartridge dispatch and own treatment | waste dispatch-storage and treatment-acceptance ledger | stream/configuration ID, opening/generation/closing storage, actual W weight/date, received and actually treated T weights/dates separately, exact hydropulping/deinking or controlled-incineration technology, operator and compatible waste acceptance, supplier stage containment, recovered output, air/water releases, reject/sludge/ash/scrubber residue masses and final fates, pending scenario replacement key | Match actual dispatch to accepted treatment by waste/configuration; verify the specific technology and supplier stage coverage, then trace downstream residues to receiving treatment/final-fate evidence. Keep unverified technologies or missing residue fates as explicit gaps; do not turn a dispatch receipt into treatment evidence. Mandatory derivation and reconciliation before delivery: c_waste keeps W and evidenced actually treated T separate. The exact compatible technology card expands T/Q once only outside supplier-contained components, including documented downstream residues. Do not expand residues again if supplier-contained; missing stages/technology remain explicit gaps or separately tagged scenarios replaced by actuals. No assumed recovery credit. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | each dispatch/acceptance and stock reconciliation | actual events through cohort closure; pending futures tagged | all included offices and receiving treatment facilities | per reference flow | scale evidence, dispatch and actual acceptance certificates, technology/configuration match, supplier stage boundary, downstream residue/fate receipts, completeness gaps and scenario-replacement record |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | completed cohort | Q=count(unique accepted final assignment IDs in declared homogeneous cohort); Q>0 finite. Count correction/reissue once; a new valuation date/purpose requires distinct scoped assignment. Report portfolio basket/count; never count both parent portfolio and child property outputs. Reversed/withdrawn reports remove their output eligibility but retain resource postings for reassignment or explicit failed-output gap. | assignment register; acceptance; version chain; withdrawal; basket | Q in Item(s) | `ghg-product-2011` |
| c_native | native resource quantities | Convert records to each card native unit, deduplicate and attribute once. B_i=D_i+sum(P_i*d_target/sum(d_all)); direct D_i bypasses shares. Zero P_i contributes0 without division; positive P_i requires finite nonnegative complete drivers and positive denominator, target<=denominator. q_i=B_i/Q. | raw readings; conversion; direct/shared marker; all beneficiary drivers; Q | native B_i and normalized q_i | `ghg-product-2011` |
| c_stock | paper, toner, fuel and refrigerant | For each physical lot reconcile opening+external receipts+paired internal transfers in=closing+external returns+consumed+evidenced irreversible air losses+non-emitted irreversible disposal+paired internal transfers out+explicit unresolved residual. Never classify an unexplained residual as an air emission or zero. Each consumed/lost/disposed child quantity inherits its lot prior-posting state and vector; newly posted U is actual consumption plus attributable evidenced irreversible loss/disposal from unposted child quantities only. First installation/use for the service consumes the evidenced unposted child quantity and posts its supply once; a paired transfer itself creates no additional manufacture, and stock-to-stock transfers retain their existing posting state. Opening mass alone is not U, unused unposted remainder retains unposted status and potential burden through transfers, and inherited/already-posted mass cannot generate new manufacture again. Record unknown positive residuals separately as supply/emission uncertainty; no completeness claim. Fuel burned differs from U; net supply deducting unused returns earns no additional return credit. R134a unused-cylinder stock, installed equipment and recovered-gas stock have separate mass ledgers. Commissioning/retirement charged-equipment transfers, recovery and reuse have matched outgoing/incoming child IDs, quantities and posting states and cancel internally. Sum evidenced air losses across these three boundaries once into r134a_air regardless of virgin/recovered or posted status. Non-emitted gas dispatched for destruction goes to r134a_waste and actual accepted r134a_treatment, not air; pending/nonmatched disposition remains a tagged scenario or explicit gap. Preserve E/H/U separation. | lot identity; posted/unposted flag; receipts; consumption; transfers; returns; balances | new native supply U and inherited vector ledger | `ghg-product-2011` |
| c_asset | capital equivalents | For validated phase k with r_k>0 and finite C_k>0, B_asset=sum(r_k*d_target,k/C_k) original-asset equivalents. Require finite 0<=r_k<=1 and complete disjoint finite nonnegative d_all with sum(d_all)<=C_k; if r_k=0 contribute0 without division, while invalid or unknown positive-residual denominators block. f_k and B_asset already include target trip/purpose attribution and bypass another share. Closing r subtracts every phase posting including idle/failed accounts. C_k is actual remaining compatible capacity, not a default life. Original supplier vector R=1 item retains original whole-asset size/configuration; revise by conserved phases, not a fresh asset. | original asset; opening r; frozen C; actual area/hour/distance driver; all prior postings | native whole-asset equivalents B_asset | `ghg-product-2011` |
| c_digital | cloud and network | vCPU*h=integral(vCPU allocation dt_seconds)/3600. Busy, reserved-idle and other reserved allocation are disjoint; traffic bytes/10^9 gives GB, GiB uses2^30 bytes and needs explicit conversion. Actual billing intervals follow real endpoints, not a 30-day default. Zero traffic may retain reserved capacity. Supplier functional reference and R match actual delivered resource, including responsibility for physical servers/power/cooling/network/end-of-life. | allocation timeline; seconds; byte counters; provider coverage; R | native resource B in vCPU*h or GB | `ghg-product-2011` |
| c_waste | waste and actual treatment | Dispatch is measured primary data; opening storage+generation=dispatch+closing storage+documented other transfers is reconciliation, not a second correction. W is dispatch; T is actual completed compatible treatment. W/Q is a physical ledger, not an expanded elementary vector. Technology-specific treatment service expands T/Q once with one owner and explicit supplier-contained stages. Close accepted treatment with actual recovered outputs, air/water releases and downstream reject/sludge/ash/scrubber residue fates, avoiding another expansion of supplier-contained residues. Unknown technology, untraced residues and pending treatment are explicit completeness gaps or separately tagged scenarios replaced by actuals; no default recovery credit. Alternatives require distinct specific cards, not a selector or exclusion of appraisal variants. Capital end-of-life already in its asset vector is not added again. T requires evidence of completed treatment for the matched dispatch cohort, not merely facility acceptance or receipt. Reconcile recipient opening stock + receipts + transfers_in = actually_treated + closing stock + transfers_out. Keep received-but-untreated quantity pending, outside actual T. | dispatch scale; storage; treatment receipt and completion evidence; scenario replacement key; supplier coverage | separate W_i and T_i ledgers | `ghg-product-2011` |
| c_vector | final environmental inventory | After q_i=B_i/Q, I=sum_{i in P}(q_i/R_i)*V_i + sum_{t in T}(q_t/R_t)*V_t + E/Q + H/Q. P is disjoint purchased-product/capital service inputs; T disjoint owned-treatment service inputs; V is supplier expanded environmental vector for positive unit-compatible reference R. E is directly collected elementary vector, H inherited already-expanded cohort vector. I never returns to native B and is never divided by Q again. Exclude reference output and waste dispatch; do not expand E or H. Label scenario components separately. | q_i; positive compatible R; supplier V; P/T ownership; direct E; inherited H; Q | I per completed qualified assignment | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all rows | Resolve selected flow and property/unit-group identities before use as a released dataset; unresolved appraisal identity does not make count support a verified service flow. No default supplier intensity or missing-identity zero. | original object and unit chain; dataset review |
| dq_scope | all strata and suppliers | Document actual building/land basket, jurisdiction, purpose, quality, inspection, portfolio composition, sample coverage and excluded components; assess desktop and automated assistance against accepted appraisal function. No unsupported all-sector average. | engagement/report comparison; coverage matrix and supplier boundary map |
| dq_records | collection and vectors | Use compatible geography/technology/time and actual meter/asset/stock/trip records. Unknown positive quantities, missing lifetime phases, unobserved required emissions, incomplete future obligations or unmatched treatment block a completeness claim and require separate gap/scenario disclosure. | coverage and uncertainty register; mass/energy/vector reconciliation |


Dimensional checks below are synthetic author examples, not empirical intensities or source-mandated formulas. A cohort Q=4 assignments, direct10 kWh plus a shared60 kWh pool with measured20/100 driver share gives B=10+12=22 kWh=79.2 MJ; q=19.8 MJ/assignment. A zero pool contributes0 without a driver division. A portfolio report covering6 properties remains1 assignment, while its property count stays a required qualifier.

Capital conservation example: original laptop already posted0.25; phase opening r=.75, C=3000 asset-hours. Observed target80h and other users120h post .75*200/3000=.05, leaving .70. A documented revised remaining capability is500 days*6h/day=3000h, frozen with r=.70. Its target60h, others240h and idle100h post .70*400/3000=.0933333, target .014. Retirement after these postings assigns .6066667 once; .25+.05+.0933333+.6066667=1. Each example driver is finite and within capacity; idle remains accounted. For an original200m2 office building with remaining1000h, C=200000m2*h; target20m2*40h=800m2*h gives fraction r*800/200000, while supplier reference remains the original200m2 building, not20m2.

Typed vector example (synthetic, one identical fossil-CO2-to-air inventory coordinate throughout, no characterization): Q=4; purchased B=12 native units, R=3 units and V=9 kgCO2 yield 9 kgCO2/assignment. Actual completed treatment T=8 kg, R=2 kg and V=6 kgCO2 yield 6 kgCO2/assignment. Direct E=4 kgCO2 and inherited H=8 kgCO2 yield 1 and 2 kgCO2/assignment. The same-coordinate inventory total is 18 kgCO2/assignment, not a multi-impact score or a sum of CO2 with CO2-equivalent. Dispatch W=10 kg may comprise 8 actually treated and 2 pending; receipt alone does not prove those 8 were treated. No vector is divided by Q twice.


Repair dimensional examples (synthetic): a shared30 vehicle-km trip has target purpose10km and other users20km. With original-car phase r=.6 and C=12000 vehicle-km, target d=10km gives B=.6*10/12000=.0005 original cars; Q=5 gives .0001 car/assignment. Multiplying by10/30 again is prohibited because d already attributes the trip. Positive r=.6 with C=0, negative, unknown or infinite blocks; r=-.1 or1.1, incomplete drivers, negative drivers or sum(d_all)>C also block. r=0 adds0 without division even when C=0; actual fuel/use remains in its own ledger.

Gas example (synthetic kg): unused unposted R134a opening5=charge transfer2+evidenced cylinder air loss.2+unused closing2.8. The2kg charge is documented first installation/use from unposted stock, so its consumed child supply posts once. New upstream U=2+.2=2.2; the2.8 remains unposted, not another supply posting. Installed2=air.3+recovery1.7. Recovered1.7=reuse transfer.4+non-emitted disposal dispatch.5+recovered closing.8. Charge/recovery/reuse are paired child transfers retaining their posted state, so recovery/reuse and the already-posted.5 disposal add no new virgin manufacture. Actual air E=.2+.3=.5 across stock/equipment, not1.0 or disposal.5. Waste dispatch W=.5 may have actual rotary-kiln treatment T=.4 and pending.1; treatment expands.4/Q once and pending.1 stays a gap/tagged replacement scenario. Unmatched balance residual is investigated, not presumed air. Final pre-treatment gas ledger2.8+.5 air+.4 installed reuse+.8 recovered+.5 dispatched=5.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference object | Require complete qualifiers, positive finite Q, unique accepted output IDs, homogeneous strata and compatible portfolio counting; reject missing Q and prohibit zero-burden normalization. | `ghg-product-2011` |
| v_conservation | native flows and capital | Verify native dimensions, one attribution and one Q division, all-beneficiary driver denominators, nonnegative bounded shares, frozen capital phases/prior-posting conservation, lot and refrigerant boundaries, travel mode and occupancy, and waste dispatch/treatment separation. Unsupported relationships remain manual review. | `ghg-product-2011` |
| v_vectors | supplier and final inventory | Check positive unit-compatible supplier R, complete original asset context, disjoint P/T/E/H ownership, scenario replacement, and no reference output or dispatch expansion. Errors, unresolved selected identities, missing physical supplier components or uncollected conditional flows block a dataset completeness claim. | `ghg-product-2011` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified appraisal-service input with preserved property basket, quality and source boundary. |
| allowed_use | Study-specific service modelling after identity/completeness review, compatible strata and supplier-unit matching. |
| excluded_use | Valuation legal compliance claim, property embodied-carbon result, generic transaction count, cross-quality ranking, or unqualified all-impact comparative claim. |
| required_metadata | property class and land status; identified property-interest basket and property count; valuation purpose and intended users; valuation basis and effective date; desktop or site-inspection route and limitations; assignment scope and report quality; geography and provider coverage; completion cohort and elapsed assignment duration; portfolio and revision counting policy; postdelivery obligation and scenario boundary |
| required_quality_disclosure | Original source/supplier reference, inventory ownership, Q, selected-flow gaps, sample coverage, actual/scenario split, WIP/failed/idle and uncertainty. Product-GHG guidance alone does not establish all-impact LCA compliance. |
| update_trigger | Scope/quality/portfolio change, new valuation route, corrected Q, changed supplier coverage, revised asset life, actual replacement of future treatment/retention scenarios or identity resolution. |


## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes,30June2025, PDF394–396; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope only; residential/nonresidential buildings/land/vacant land and adjacent categories. No environmental coefficients. |
| occ-appraisal-2010 | official_guidance | Interagency Appraisal and Evaluation Guidelines,2010, PDF24–28, sectionsVI.B, VIII–X; https://www.occ.gov/news-issuances/news-releases/2010/nr-ia-2010-138a.pdf | Historical US lender guidance: engagement, intended use, inspection/research and report scope motivate quality strata. Not a current legal rule or universal requirement; no environmental factors. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard,2011, PDF29–31,33,38,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General product-GHG functional/reference units, lifecycle and allocation principles. Native accounting, capital phase and stock formulas here are authored collection rules, not source-prescribed coefficients or all-impact LCA approval. |
